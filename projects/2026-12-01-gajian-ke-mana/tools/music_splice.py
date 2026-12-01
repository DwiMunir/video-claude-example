import subprocess, numpy as np, json, sys
SR=44100
def load(f, filt=None):
  cmd=['ffmpeg','-v','error','-i',f]+(['-af',filt] if filt else [])+['-ac','2','-ar',str(SR),'-f','f32le','-']
  return np.frombuffer(subprocess.run(cmd,capture_output=True).stdout,np.float32).reshape(-1,2).copy()
def save(x,f):
  p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-']+f.split(),input=x.astype(np.float32).tobytes())
import os; src=os.environ.get('SRC','assets/music/music-gen1-unedited.mp3')
o=load(src)
S=lambda t:int(round(t*SR))
XF=S(0.015)
def splice(segs):
  out=segs[0]
  for s in segs[1:]:
    r=np.linspace(0,1,XF)[:,None]
    out=np.concatenate([out[:-XF], out[-XF:]*(1-r)+s[:XF]*r, s[XF:]])
  return out
pre_splice=0.015  # cut just before each beat transient
c=lambda a,b:o[S(a-pre_splice):S(b-pre_splice)+XF]
# pre-drop: 0-0.54 | skip to 1.54 | ... 5.54 | jump back to 1.54 | ... 8.04  (net +3.0 s)
pre=splice([o[:S(0.54-pre_splice)+XF], c(1.54,5.54), c(1.54,8.04)])
pre=pre[:-XF] if len(pre)>S(11.1) else pre
save(pre,'-c:a pcm_f32le pre.wav')
subprocess.run(['ffmpeg','-v','error','-y','-i','pre.wav','-af',f'atempo={len(pre)/SR/11.20:.6f}','-c:a','pcm_f32le','pre_s.wav'])
pre_s=load('pre_s.wav')
n=S(11.20)-S(pre_splice)  # drop transient lands at 11.20
pre_s=pre_s[:n] if len(pre_s)>=n else np.concatenate([pre_s,np.zeros((n-len(pre_s),2),np.float32)])
# post-drop: 8.04-12.04 | 16.04-end   (cut 2 bars incl. break)
post=splice([o[S(8.04-pre_splice):S(12.04-pre_splice)+XF], o[S(16.04-pre_splice):]])
y=splice([np.concatenate([pre_s,np.zeros((XF,2),np.float32)]) if False else pre_s, post]) if False else None
r=np.linspace(0,1,XF)[:,None]
y=np.concatenate([pre_s[:-XF], pre_s[-XF:]*(1-r)+post[:XF]*r, post[XF:]])
y=y[:S(30.0)]
if len(y)<S(30.0): y=np.concatenate([y,np.zeros((S(30.0)-len(y),2),np.float32)])
save(y,'-c:a pcm_f32le spliced.wav')
print('spliced', len(y)/SR)

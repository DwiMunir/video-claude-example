import subprocess, numpy as np
SR=44100; S=lambda t:int(round(t*SR))
def load(f, filt=None):
  cmd=['ffmpeg','-v','error','-i',f]+(['-af',filt] if filt else [])+['-ac','2','-ar',str(SR),'-f','f32le','-']
  return np.frombuffer(subprocess.run(cmd,capture_output=True).stdout,np.float32).reshape(-1,2).copy()
y=load('spliced.wav'); N=len(y); t=np.arange(N)/SR
lp=load('spliced.wav','lowpass=f=650,lowpass=f=650')[:N]
lp2=load('spliced.wav','lowpass=f=1400')[:N]
def ramp(a,b,c,d):  # 0 before a, up to 1 at b, 1 until c, down to 0 at d
  return np.clip(np.minimum((t-a)/max(b-a,1e-6),(d-t)/max(d-c,1e-6)),0,1)
# s02 deflated filter dip 3.44->6.32 (75% lowpassed, -2 dB)
m1=ramp(3.30,3.60,6.20,6.32)*0.75
# record-scratch stop 6.32-7.01 (20 ms fades)
stop=ramp(6.32,6.34,6.99,7.01)
# build 7.01 -> 11.20: lowpass sweep (blend lp->full) + gain -5 dB -> 0 dB
b=np.clip((t-7.01)/(11.18-7.01),0,1); inb=(t>=6.99)&(t<11.20)
mb=np.where(inb,(1-b)**1.6,0)
# light under the demo pause 18.2-20.2: lowpass 1.4k blend 70% and -3 dB, no stop
ml=ramp(18.05,18.35,20.05,20.35)*0.70
mix_lp=np.maximum(m1,mb)
out=y*(1-mix_lp)[:,None]+lp*mix_lp[:,None]
out=out*(1-ml)[:,None]+lp2*ml[:,None]
g_db=-2*ramp(3.30,3.60,6.20,6.32) -5*np.where(inb,1-b,0) -3*ramp(18.05,18.35,20.05,20.35)
out*=10**(g_db/20)[:,None]
out*=(1-stop)[:,None]
# logo motif: E5 G5 B5 mallet (E minor tonic triad), 16th pickup on the grid
def mallet(f,dur,amp):
  tt=np.arange(S(dur))/SR
  env=np.exp(-tt/ (0.18 if dur<0.5 else 0.32))*(1-np.exp(-tt/0.002))
  s=np.sin(2*np.pi*f*tt)+0.35*np.sin(2*np.pi*f*3.98*tt)*np.exp(-tt/0.05)+0.12*np.sin(2*np.pi*f*2*tt)
  return amp*s*env
motif=np.zeros(N)
for st,f,d in [(25.95,659.26,0.45),(26.20,783.99,0.45),(26.45,987.77,1.2)]:
  s=mallet(f,d,1.0); i=S(st); motif[i:i+len(s)]+=s[:N-i]
pk=np.abs(out[S(24):S(27)]).max()
motif*=pk*0.38/np.abs(motif).max()
out[:,0]+=motif*0.9; out[:,1]+=motif
# reverb tail from the final hit (26.95-27.40) ringing to 30.0
rng=np.random.default_rng(7); L=S(4.5)
it=np.arange(L)/SR; dec=np.exp(-6.9*it/4.2)
ir=rng.standard_normal((L,2))*dec[:,None]
k=np.ones(6)/6; ir=np.stack([np.convolve(ir[:,c],k,'same') for c in range(2)],1)
ir/=np.sqrt((ir**2).sum(0))
hit=np.zeros((S(0.45),2)); seg=out[S(26.95):S(27.40)]; hit[:len(seg)]=seg
w=np.hanning(S(0.06)); hit[-len(w)//2:]*=w[len(w)//2:][:,None]
nf=1<<int(np.ceil(np.log2(len(hit)+L)))
wet=np.fft.irfft(np.fft.rfft(hit,nf,axis=0)*np.fft.rfft(ir,nf,axis=0),nf,axis=0)[:len(hit)+L]
st=S(26.95); e=min(N,st+len(wet))
out[st:e]+=wet[:e-st]*1.1
# keep 30.0 exact, 15 ms click guard at the very end only
fe=S(0.015); out[-fe:]*=np.linspace(1,0,fe)[:,None]
pk=np.abs(out).max(); out*=0.89/pk if pk>0.89 else 1
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','192k','-t','30.0','music-edit.mp3'],input=out.astype(np.float32).tobytes())
print('peak',pk)

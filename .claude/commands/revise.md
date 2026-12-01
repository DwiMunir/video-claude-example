---
description: Apply feedback to an existing video project and re-render only what changed.
argument-hint: <slug> <feedback>
---

Feedback: $ARGUMENTS

1. Load `projects/<slug>/project.json` and figure out which stage the feedback touches:
   - wording / facts → scriptwriter → re-run TTS → motion-builder retime → assemble
   - look / colours / fonts → art-director (update style-brief.md) → motion-builder → assemble
   - a scene's animation → motion-builder (that scene only) → render → assemble
   - captions / music level / ducking → edit `project.json` → assemble only
   - voice → user picks voice → TTS → motion-builder retime → assemble
2. If the change is crucial or ambiguous (changes a fact, the hook, the style, or the length
   by > 20 %), confirm with the user first.
3. Re-run QA, deliver the new files, and log the change in `project.json.decisions`.

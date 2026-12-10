# Avatar revision — articulated movement pass

The Three.js walkthrough avatar is a bespoke procedural character based on the supplied full-body reference photograph.

## Reference details retained
- tall, slim silhouette
- short, close-cropped dark hair
- warm medium-brown skin tone
- muted plum/purple crew-neck sweatshirt
- blue straight-cut jeans
- black low-top trainers with light soles

## This pass adds
- a delta-time gait cycle rather than a wall-clock animation phase, so movement speed remains consistent across frame rates
- eased acceleration and deceleration when starting or stopping
- alternating hip/leg stride, knee flexion and foot roll
- counter-swinging arms, articulated elbows and hand movement
- subtle torso breathing, weight shift and head motion while idle
- station-aware head turning so the character looks toward nearby portfolio content
- a small greeting gesture as the character approaches a destination
- smoother third-person camera follow and character turning

## Technical honesty
The character is articulated procedural Three.js geometry. It is not a photogrammetry scan, a photorealistic digital double, or a skinned GLB/FBX rig. The face and body are stylised approximations of the visible reference details. A closer facial likeness and natural cloth deformation would require a dedicated sculpted model, proper skinning/weight painting, and motion-captured or authored animation clips.

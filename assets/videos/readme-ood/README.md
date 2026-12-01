# HUMANO-Plus website comparison previews

These previews use the exact ID/OOD pairs and first selectable variants in `website/src/content.json`. They illustrate distribution shifts for A-1 (apple into basket), not policy success. Every video panel uses source time 0–3 seconds at 1× playback, rendered at 8 fps and 320 × 180 pixels. ID is on the left and OOD is on the right.

| Factor | Website selection | ID source | OOD source | GIF |
| --- | --- | --- | --- | --- |
| Distractor | Default | [background-id-full.mp4](../../ood/A-1/background-id-full.mp4) | [distractors-thor.mp4](../../ood/A-1/distractors-thor.mp4) | [distractor.gif](distractor.gif) (1158 KiB) |
| Lighting | Variant 1 | [camera_original.mp4](../../ood/A-1/camera_original.mp4) | [lighting_single_light.mp4](../../ood/A-1/lighting_single_light.mp4) | [lighting.gif](lighting.gif) (1150 KiB) |
| Background | Scene 1 | [background-id-full.mp4](../../ood/A-1/background-id-full.mp4) | [background-ood-full.mp4](../../ood/A-1/background-ood-full.mp4) | [background.gif](background.gif) (1229 KiB) |
| Camera Viewpoint | Variant 1 | [camera_original.mp4](../../ood/A-1/camera_original.mp4) | [camera_yaw_plus10.mp4](../../ood/A-1/camera_yaw_plus10.mp4) | [camera.gif](camera.gif) (1235 KiB) |
| Sensor Noise | Variant 1 | [background-id-full.mp4](../../ood/A-1/background-id-full.mp4) | [full-blur-1.mp4](../../ood/A-1/full-blur-1.mp4) | [sensor.gif](sensor.gif) (1163 KiB) |

Background uses task-matched videos in different floorplans; matching clip time does not imply identical room layout or frame-level motion alignment. The sensor preview retains the website’s first blur setting rather than exaggerating it. The camera preview uses yaw +10°; lighting uses the first single-light variant.

## Other website factors

Language compares the canonical instruction with its held-out paraphrase; it is represented as text, not a video. Robot Initial State compares the original static exocentric images below, without altering them.

- ID instruction: “pick up the apple on the low table and place it in the basket”
- OOD Variant 1: “The robot uses its right hand to pick up the apple from the low table and place it inside the basket.”
- Robot ID: [original exocentric view](../../ood/A-1/robot_initial_id_top.png)
- Robot OOD: [perturbed exocentric view](../../ood/A-1/robot_initial_ood_top.png)
- Robot perturbation from the website: 10 cm along y and 10° yaw; task objects and non-root joints are fixed.

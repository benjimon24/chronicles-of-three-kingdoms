# Map animations still to add

The eight playable chapters need four new animations. Eight other effects already move on the map and could use painted artwork. [The effects guide](effects.md) contains the image prompts, file paths and art checks for all twelve.

## Missing animations

The scene IDs and step numbers below identify the shots in the chapter films. Start with **arrows at Puyang**. The caption says arrows are falling, but the player sees marching dust.

| Animation | Where to check | What should happen |
| --- | --- | --- |
| Arrow volleys | Cao Cao’s Revenge, Puyang (`cc-pw`, step 5) | Arrows fly inward toward Cao Cao from the surrounding lines. Stagger their release and fade them on impact. End the volley before Dian Wei throws his halberds. |
| River fog | Red Cliffs, the straw boats (`rc-ar`, steps 4–7) | Low banks of fog drift across the river as the boats approach. Keep the boats and their labels readable. Thin the fog at sunrise so the return trip is clear. |
| Lightning | The Fall of Lu Bu, plum wine (`lb-pw`, step 7) and The Emperor and the Tigers, the storm (`et-st`, step 7) | Time one brief flash to Liu Bei dropping his chopsticks. In the duel, light up the horizon as the storm separates the fighters. Let the light fade back into dusk. |
| Snow | The Sleeping Dragon, the visit to Longzhong (`sd-sn`, step 2) | Replace the road dust with windblown snow. Let larger flakes pass in front of a slower, finer layer. Clear the weather by the New Year visit in step 5. |

The straw boats need two effects at once. Keep fog over the river as the drums sound in step 5, then send arrows toward the boats when Cao Cao orders the volley in step 6. That step displays a full-screen painting. Decide where the arrows appear before wiring the cue. The map canvas sits underneath the painting, so an effect drawn there alone will be hidden. Check that the viewer can see the volley and read the caption together.

## Existing animations that need painted detail

| Effect | Current rendering | Visual check |
| --- | --- | --- |
| Flames | Rising orange dots | Give the fire a visible base and tapered tongues along the ships at Red Cliffs (`rc-fi`, step 6). |
| Smoke | Expanding dark circles | Let plumes rise and drift downwind. A burned town can keep smoking after flames die. |
| Dust | Translucent circles along routes | Trail the rear of the marching force. Keep the road ahead clear and avoid dust on water. |
| Blade clashes | Short radiating strokes | Burst briefly where the armies meet, then fade before the retreat. |
| Embers | Glowing orange particles | Carry isolated flecks above the flames and let them dim as they rise. |
| Ripples and foam | Blue ovals | Follow the point where troops enter the water and let the wake widen behind them. |
| Torchlight | Yellow points on night routes | Follow the moving column with small, uneven pools of light. |
| Stones and logs | Dots on curved trajectories | At Guandu (`guandu-m3`, step 3), show heavy stones arcing toward the siege towers. Keep their shape and speed distinct from arrows. |

## Playback checks

1. Define the cue in the [chapter films](../src/engine/films.ts). A [shot](../src/engine/film.ts) currently accepts one primary effect and optional rain. Allow overlapping weather and projectiles before testing the straw boats.
2. Use the [battle effects renderer](../src/engine/battleEffects.ts) and the film clock for movement. Pause, seek backward and replay at another speed. At the same story time, the particles should be in the same positions.
3. Check the map at regional and local zoom. Keep portraits, Chinese seals, banners, location names and captions legible. Move the camera and confirm the effect stays attached to its route or landmark.
4. Seek out of the scene and check that the effect clears. With reduced motion enabled, skip animated overlays and lightning flashes.

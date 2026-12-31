# Paint the moving effects

See [Map animations still to add](animations.md) for playback examples, scene IDs and acceptance checks.

**Status:** open. It needs an agent or person who can generate images. The app does not use these files yet: once they are here, a developer has to connect them (see the end).

The map already has moving fire, smoke, dust and more, but the app draws all of it from plain dots, circles and lines. These twelve pictures would replace the dots with painted shapes, and add four effects the story needs and does not have.

ChatGPT paints the **pieces**, and the app does the **moving**. So there is no animation, GIF or video to make, and no sequence of frames that has to line up. Each file holds four versions of one shape, and the app mixes, moves, turns and fades them.

## The list, best first

| | Effect | Where it plays | What the app draws today | Save as |
|---|---|---|---|---|
| 1 | Flames | 39 shots, from the burning of Luoyang to Red Cliffs | Orange dots that drift upward | `public/assets/effects/flames.png` |
| 2 | Smoke | 46 shots: every fire, and towns after one | Dark circles | `public/assets/effects/smoke.png` |
| 3 | Dust | 377 shots: almost every march and charge | Pale, see-through circles | `public/assets/effects/dust.png` |
| 4 | Arrows | New. About 20 shots, such as Cao Cao surrounded at Puyang, Sun Jian’s ambush and the straw boats | Nothing, apart from small dots in one siege at Guandu | `public/assets/effects/arrows.png` |
| 5 | Clash of blades | 82 shots: every battle | Short yellow lines flying outward | `public/assets/effects/sparks.png` |
| 6 | Embers | 39 shots, over every fire | Small orange dots | `public/assets/effects/embers.png` |
| 7 | Ripples and foam | 13 shots: river crossings, floods and Dilu’s leap | Thin blue ovals | `public/assets/effects/water.png` |
| 8 | Torchlight | About 110 night shots | Faint yellow circles | `public/assets/effects/torch.png` |
| 9 | Stones and logs | 4 shots: the stone throwers at Guandu, Shen Pei’s tunnel, Sun Jian’s ambush and the hill at Xinye | Small yellow dots | `public/assets/effects/stones.png` |
| 10 | Lightning | New. 3 shots: plum wine and thunder, and the storm that ends Sun Ce’s fight with Taishi Ci | Nothing | `public/assets/effects/lightning.png` |
| 11 | River fog | New. 4 shots: the straw boats at Red Cliffs | Nothing | `public/assets/effects/fog.png` |
| 12 | Snow | New. 2 shots: Liu Bei’s visit to Zhuge Liang in the snow | Nothing | `public/assets/effects/snow.png` |

Start with **flames, smoke, dust and arrows**. They change the most shots. Try flames alone first, and check it in the app before painting the rest.

**Leave these to the app:** rain, the darkening at night, the glowing ring around an army, moving route lines, and the change of land from one lord’s color to another’s. Code already draws them well, and a picture would not help.

## How to make one

1. Start a new chat. Attach the file named above the prompt. Paste the whole box and ask for one image.
2. Check it against the list below.
3. Save it exactly as it was generated, as a PNG at the path given. Never resize or stretch it.

## Check every one

- [ ] Four separate shapes, one in each quarter, and none crosses the middle lines (fog is one wide picture instead).
- [ ] The background is flat and even right to the corners: pure black, or see-through for arrows and stones. A painted checkerboard is not see-through.
- [ ] Shrink it to the size of a thumbnail. Each shape is still easy to recognize.
- [ ] Nothing extra: no ground, people, frame, lettering or signature.
- [ ] It looks painted, and belongs with the story pictures.

## 1. Flames

Save as `public/assets/effects/flames.png`. Attach `docs/pictures/references/style-lamplight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Four tongues of fire, seen from the side, each rising from a narrow base at the bottom to one or two curling tips. Deep orange-red outside, bright orange inside, pale yellow at the heart near the base.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate flame in the center of each square. The four are different shapes of the same thing, about the same size. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
Pure flat black (#000000) everywhere behind the shapes, right to the edges. No glow, haze, texture, ground or shadow on the black. The app turns black into see-through, so the brighter a part is, the more solid it will look.

MUST BE RIGHT
Flames only: no wood, no smoke, no sparks, no candle or torch. The base of each flame sits at the same height in its square, so that the app can stand them side by side. Clear, simple outlines: on the map each is about as tall as a thumbnail. No writing, signature or border.
```

What the app will do with it: It flickers between the four shapes, sways them and stacks several into one fire.

## 2. Smoke

Save as `public/assets/effects/smoke.png`. Attach `docs/pictures/references/style-lamplight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Four rounded, billowing puffs of smoke, each built from three to five curled lobes, painted in white and light gray only, with soft, ragged edges that fade out.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate puff of smoke in the center of each square. The four are different shapes of the same thing, about the same size. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
Pure flat black (#000000) everywhere behind the shapes, right to the edges. No glow, haze, texture, ground or shadow on the black. The app turns black into see-through, so the brighter a part is, the more solid it will look.

MUST BE RIGHT
White and gray only, with no color: the app tints them black for fire or brown for ruins. No flames, no ground, no long column. No writing, signature or border.
```

What the app will do with it: Puffs rise, grow, turn slowly and fade, one behind another.

## 3. Dust

Save as `public/assets/effects/dust.png`. Attach `docs/pictures/references/style-daylight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Four low, wide clouds of dust as kicked up by hooves, about twice as wide as they are tall, flat along the bottom and lumpy along the top, painted in white and light gray only, thin and wispy at the edges.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate low cloud of dust in the center of each square. The four are different shapes of the same thing, about the same size. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
Pure flat black (#000000) everywhere behind the shapes, right to the edges. No glow, haze, texture, ground or shadow on the black. The app turns black into see-through, so the brighter a part is, the more solid it will look.

MUST BE RIGHT
White and gray only: the app tints them the color of the ground. They must look lighter and thinner than smoke. No horses, people, stones or grass. No writing, signature or border.
```

What the app will do with it: Clouds trail behind an army as it moves, then settle.

## 4. Arrows

Save as `public/assets/effects/arrows.png`. Attach `docs/pictures/references/style-daylight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Four single Chinese arrows of the Han period, each lying perfectly level and pointing to the RIGHT: a slim, straight brown wooden shaft, a small three-edged iron head at the right end, and gray-brown feathers at the left end.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate arrow in the center of each square. The four are different shapes of the same thing, about the same size. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
A fully transparent background, saved as a PNG with real transparency. Do not paint a gray-and-white checkerboard. If you cannot make transparency, use one flat bright green (#00FF00) with no shading instead. No cast shadow and no ground.

MUST BE RIGHT
Every arrow is whole and perfectly straight, with ONE head and ONE set of feathers. All four point the same way. They differ only slightly in the color of the wood and feathers. No bow, no hand, no motion blur, no flames. No writing, signature or border.
```

What the app will do with it: It turns each arrow along a curved path and sends many at once for a volley.

## 5. Clash of blades

Save as `public/assets/effects/sparks.png`. Attach `docs/pictures/references/style-lamplight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Four star-shaped bursts of sparks, as when two steel blades strike: a small, intense white-yellow center with eight to twelve thin, uneven streaks of gold and orange shooting out in all directions.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate burst of sparks in the center of each square. The four are different shapes of the same thing, about the same size. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
Pure flat black (#000000) everywhere behind the shapes, right to the edges. No glow, haze, texture, ground or shadow on the black. The app turns black into see-through, so the brighter a part is, the more solid it will look.

MUST BE RIGHT
No weapons, no smoke, no blood, no cartoon outlines and no lettering. The center of each burst is at the exact center of its square. No writing, signature or border.
```

What the app will do with it: One burst flashes and fades between the two armies, then another takes its place.

## 6. Embers

Save as `public/assets/effects/embers.png`. Attach `docs/pictures/references/style-lamplight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Four loose scatters of glowing embers, each made of ten to fifteen tiny flakes of different sizes, bright orange and yellow, with a few dull red ones.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate loose scatter of embers in the center of each square. The four are different shapes of the same thing, about the same size. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
Pure flat black (#000000) everywhere behind the shapes, right to the edges. No glow, haze, texture, ground or shadow on the black. The app turns black into see-through, so the brighter a part is, the more solid it will look.

MUST BE RIGHT
Small, separate flakes with clear black between them. No flames and no smoke. No writing, signature or border.
```

What the app will do with it: They float up on the wind above the flames.

## 7. Ripples and foam

Save as `public/assets/effects/water.png`. Attach `docs/pictures/references/style-daylight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Four patches of disturbed river water seen from above at a slant: curved white crests of foam and thin ripple lines, painted in white and very pale blue in the manner of a Chinese ink painting.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate patch of broken water in the center of each square. The four are different shapes of the same thing, about the same size. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
Pure flat black (#000000) everywhere behind the shapes, right to the edges. No glow, haze, texture, ground or shadow on the black. The app turns black into see-through, so the brighter a part is, the more solid it will look.

MUST BE RIGHT
Only the crests and ripples, with black between them. No whole river, no shore, no boats, no fish. No splash that stands up tall. No writing, signature or border.
```

What the app will do with it: Patches drift with the current, and fade in and out around a crossing.

## 8. Torchlight

Save as `public/assets/effects/torch.png`. Attach `docs/pictures/references/style-lamplight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Four small torch flames, each a bright yellow-white teardrop with an orange edge, inside a soft, round, dim golden glow that fades completely to black before the edge of its square.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate small torch flame with its glow in the center of each square. The four are different shapes of the same thing, about the same size. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
Pure flat black (#000000) everywhere behind the shapes, right to the edges. Apart from each flame’s own round glow, no haze, texture, ground or shadow on the black. The app turns black into see-through, so the brighter a part is, the more solid it will look.

MUST BE RIGHT
Flame and glow only: no torch handle, no hand and no smoke. No writing, signature or border.
```

What the app will do with it: A line of them moves along the road with an army at night.

## 9. Stones and logs

Save as `public/assets/effects/stones.png`. Attach `docs/pictures/references/style-daylight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Top left: one rough gray boulder. Top right: one smaller, round, chipped gray stone. Bottom left: one short, thick, freshly cut tree trunk lying level, with bark and pale cut ends. Bottom right: one jagged brown rock.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate object in the center of each square. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
A fully transparent background, saved as a PNG with real transparency. Do not paint a gray-and-white checkerboard. If you cannot make transparency, use one flat bright green (#00FF00) with no shading instead. No cast shadow and no ground.

MUST BE RIGHT
Here the four are different objects, as listed. No people, no machine, no dust and no fire. No writing, signature or border.
```

What the app will do with it: They fly in an arc or roll downhill, turning as they go.

## 10. Lightning

Save as `public/assets/effects/lightning.png`. Attach `docs/pictures/references/style-lamplight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Four forked bolts of lightning, each running from the top of its square to the bottom, white with a thin, pale violet edge, with two to four thinner branches.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate bolt of lightning in the center of each square. The four are different shapes of the same thing, about the same size. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
Pure flat black (#000000) everywhere behind the shapes, right to the edges. No glow, haze, texture, ground or shadow on the black. The app turns black into see-through, so the brighter a part is, the more solid it will look.

MUST BE RIGHT
No clouds, no landscape and no rain. Jagged but natural, not a cartoon zigzag. No writing, signature or border.
```

What the app will do with it: One bolt flashes for an instant and the whole map brightens.

## 11. River fog

Save as `public/assets/effects/fog.png`. Attach `docs/pictures/references/style-daylight.png`.

```text
Paint one picture. Landscape, 16:9.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Long, level bands of drifting river fog, seen from the side, in white and light gray only. The bands are thick across the middle, with thin gaps between them, and fade out softly toward the top and the bottom.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
The fog runs across the whole width, from the left edge to the right edge. The heights of the bands at the left edge match those at the right edge, so that two copies can sit side by side without a visible seam.

BACKGROUND
Pure flat black (#000000) everywhere behind the shapes, right to the edges. No glow, haze, texture, ground or shadow on the black. The app turns black into see-through, so the brighter a part is, the more solid it will look.

MUST BE RIGHT
White and gray only. No boats, mountains, water, birds, sun or moon. No writing, signature or border.
```

What the app will do with it: Two layers slide slowly past each other over the river, then thin out as the sun rises.

## 12. Snow

Save as `public/assets/effects/snow.png`. Attach `docs/pictures/references/style-daylight.png`.

```text
Paint one sheet of pieces for an animated map.

ATTACHED IMAGES
Image 1: the painting style only.

WHAT TO PAINT
Four loose scatters of falling snow, each made of about twelve soft, round, irregular white flakes of different sizes.

STYLE
Hand-painted Chinese ink-and-color style, like image 1: bold brush shapes, a few flat tones and soft ink edges. Not a photograph, not 3D, not glossy game art. Do not copy the people, objects, layout or silk texture of image 1.

LAYOUT
One square image, 1:1, divided into an invisible 2 by 2 grid of four equal squares. Paint ONE separate loose scatter of snowflakes in the center of each square. The four are different shapes of the same thing, about the same size. Each fills about two thirds of its square, and none touches another or crosses into the next square. Draw no grid lines.

BACKGROUND
Pure flat black (#000000) everywhere behind the shapes, right to the edges. No glow, haze, texture, ground or shadow on the black. The app turns black into see-through, so the brighter a part is, the more solid it will look.

MUST BE RIGHT
Simple soft dabs of white paint, not six-pointed crystal shapes. Clear black between the flakes. No ground and no sky. No writing, signature or border.
```

What the app will do with it: Three layers fall at different speeds.

## For the developer who connects them

- `src/engine/battleEffects.ts` draws every effect on one canvas, timed by the film clock, so that jumping to a moment always shows the same frame. Keep it that way: choose the shape, position and angle from the clock and the existing `seed` function, never from `Math.random`.
- Black sheets: turn brightness into transparency once, when the file loads. Tint smoke and dust by filling over that shape. Draw flames, sparks, embers, torches and lightning with `globalCompositeOperation='lighter'`.
- If arrows or stones arrive on green, remove the green once when the file loads.
- Keep the present dots as the fallback until a file has loaded, and keep skipping all effects when the viewer asks for reduced motion.
- Arrows, snow, fog and lightning are new effect names. Add them to the shots that need them in the film files, such as `src/engine/redCliffsFilm.ts`. A shot can have only one effect today, so arrows over a fire need a small change first.
- Smoke, dust and fog must never hide a flag or its name.

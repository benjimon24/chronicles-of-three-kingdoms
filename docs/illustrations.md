# Paint the pictures

All 57 story paintings are connected across eight chapters. The 17 reference cards and the three portrait references below are available. See [characters still using fallbacks](pictures/missing-portraits.txt) for the remaining portrait work.

For revisions, follow this order.

1. **[Three portraits](pictures/1-portraits.md):** Zhao Yun, Zhang Fei and Zhuge Liang.
2. **[Reference cards](pictures/2-reference-cards.md):** one sheet for each main person, with face, whole figure and weapon.
3. **The pictures:** [Yellow Turbans](pictures/yellow-turbans.md), [Dong Zhuo](pictures/dong-zhuo.md), [Cao Cao’s Revenge](pictures/cao-cao-revenge.md), [The Emperor and the Tigers](pictures/emperor-and-tigers.md), [The Fall of Lu Bu](pictures/fall-of-lu-bu.md), [Guandu](pictures/guandu.md), [The Sleeping Dragon](pictures/sleeping-dragon.md), [Red Cliffs](pictures/red-cliffs.md).

The moving effects on the map, such as fire, dust and arrows, have [their own list](effects.md).

You need only the cards of the people in the picture you are painting. A good first set is Zhang Fei, Zhao Yun, Zhuge Liang, Liu Bei, Guan Yu and Cao Cao: with those you can paint all five pictures in The Sleeping Dragon.

## Check scale before accepting a painting

Compare mounted scenes with the [Changban bridge](../public/assets/sleeping-dragon/br.png) and the [duel at sunset](../public/assets/cao-cao-revenge/xc.png). Check the original PNG at full size. The rider sits over the saddle with one leg on each side. Side views usually hide the far boot. Check that the horse has enough leg below the stirrups and that nearby riders share the same scale. Leave space for captions by stepping back. Never compress the figures to fit.

The twelve earlier panoramas listed in `panoramas` in [paintings.ts](../src/data/paintings.ts) keep their original 3:1 framing. Remove an entry from that set when replacing its file with a new landscape painting.

## How to paint one

1. Start a new chat for each picture, so that nothing carries over from the last one.
2. Attach the files listed above the prompt, **in the order given**. The prompt calls them image 1, image 2 and so on.
3. Paste the whole box and ask for **one** picture.
4. Check it against the list under the prompt. Zoom in on hands, faces and both ends of every weapon.
5. Fix mistakes one at a time (see below). If the face or the layout is wrong, start again instead.
6. Save the file **exactly as it was generated**, as a PNG at the path given.
7. Set `ready:true` where the prompt says. If you changed what the picture shows, change its `alt` text too.
8. Run `npx tsx --test src/data/paintings.test.ts src/data/portraits.test.ts`.
9. Play the section on a wide screen and at phone width.

## Never resize a picture

Earlier versions of these prompts asked for exactly 2172 × 724 pixels. That is wider than image generators normally paint, and pictures came back stretched.

- Ask for landscape 16:9. The app also takes 3:2.
- Any pixel size is fine from 1200 wide. The app fits the picture to the screen by itself.
- Do not run a script that changes the width or height. If a picture has the wrong shape, generate it again.
- Signs of stretching: wide faces, short fat horses, an oval sun, moon or wheel.

## Fix one mistake

Attach the picture as image 1 and the reference card as image 2. Then send this, with the parts in brackets filled in:

```text
Edit image 1. Change only this: [Zhang Fei’s spear has a forked tip. Give it ONE sharp point, as on the card in image 2].
Keep everything else exactly as it is: every face, pose, piece of clothing, color, the background, the composition and the 16:9 shape.
```

Ask for one change at a time. After two or three edits a picture starts to lose detail, so go back to the original prompt.

## Which moments get a picture

Only moments that fans of the novel know by name. A scene does not need a picture just because little happens on the map. Each moment gets one picture.

## Change a prompt

The prompts are generated. Do not edit the files in `docs/pictures/` that end in `.md`.

- A person’s looks, clothes or weapon: `docs/pictures/cast.ts`. The change reaches every picture they are in.
- What one picture shows: `docs/pictures/scenes.ts`.

Then run `npx tsx docs/pictures/build.ts`.

## What comes from the novel

Faces that already have a portrait in the app follow that portrait. These details come from the text of 三國演義. Other clothes, ages, colors and room layouts are our own design.

| Detail | Text | Chapter |
|---|---|---|
| Zhang Fei: round eyes, tiger’s whiskers | 豹頭環眼，燕頷虎鬚 | 1 |
| Guan Yu: long beard, red face, phoenix eyes | 髯長二尺，面如重棗，丹鳳眼，臥蠶眉 | 1 |
| Zhao Yun: thick brows, big eyes, broad face | 濃眉大眼，闊面重頤 | 7 |
| Zhuge Liang: fair face, silk headcloth, crane-feather robe | 面如冠玉，頭戴綸巾，身披鶴氅 | 38 |
| Lu Bu: three-pronged purple-gold crown, red flowered brocade | 三叉束髮紫金冠，西川紅錦百花袍 | 5 |
| Red Hare: charcoal red with no other hair | 火炭般赤，無半根雜毛 | 3 |
| Dilu: tear grooves under the eyes, white spots at the forehead | 眼下有淚槽，額邊生白點 | 34 |
| The brothers’ weapons | 雙股劍，青龍偃月刀，丈八點鋼矛 | 1 |
| Zhuge Liang sleeps on his back | 仰臥於草堂几席之上 | 38 |
| Cao Cao hides his face with his hand | 以手掩面 | 12 |
| Sun Quan: blue-green eyes, purple beard | 碧眼紫髯 | 43 |
| Zhuge Liang calls the wind barefoot, hair loose, in a priest’s robe | 身披道衣，跣足散髮 | 49 |
| The blade is about a foot long and set with jewels | 其刀長尺餘，七寶嵌飾 | 4 |

The exact shapes of the crescent blade, the serpent spear and the halberd follow later tradition. The novel names them and does not draw them.

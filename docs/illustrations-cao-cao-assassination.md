# Paint Cao Cao's attempt on Dong Zhuo

**Status:** open. It needs an agent or person who can generate images.

Moment 5 of the Dong Zhuo chapter (`dz-kn`, about 4:02 to 4:39) happens indoors, but the viewer sees only two flags at Luoyang on an empty map. Paint three pictures, for the shots `kn-1`, `kn-3` and `kn-4`, and show them full screen behind the caption. `kn-2`, where he borrows the blade, stays on the map. `kn-5` stays on the map, because Cao Cao's ride east is worth seeing there.

If you can make only one, make `kn-4`, the mirror.

## Files

| Shot | Save as | What happens |
|---|---|---|
| `kn-1` | `public/assets/dong-zhuo/kn-1.png` | Cao Cao laughs at the weeping ministers |
| `kn-3` | `public/assets/dong-zhuo/kn-3.png` | Cao Cao draws behind Dong Zhuo's back |
| `kn-4` | `public/assets/dong-zhuo/kn-4.png` | Dong Zhuo sees him in the mirror |

- PNG, 2172 × 724 pixels (3:1), like the pictures in `public/assets/guandu/`.
- A desktop screen crops the picture to about the middle two thirds of its width, and the caption covers the bottom third. Keep faces, hands, the blade and the mirror in the middle 60% of the width and the upper 60% of the height. A phone shows the whole picture.

## Prompts

Give the generator two references: `public/assets/guandu/guandu-m3b-xuyou.png` for the painting style, and `public/assets/commanders.png` for Cao Cao's face (first row, first face). If `public/assets/commanders-dong-zhuo.png` exists by then, use its faces for Dong Zhuo, Lu Bu and Wang Yun. Start every prompt with this:

> Match the style of the attached scene exactly: semi-realistic ink-and-color painting on woven silk, firm dark linework, flat shadows, a few strong colors, one warm light source. China, 189 CE, late Han dynasty clothes and furniture: low couches, floor mats, wooden screens, bronze lamps, no chairs. A wide 3:1 picture. All faces and important objects sit in the middle 60% of the width and the upper 60% of the height. The outer edges and the bottom third hold only floor, walls and shadow. No text, seals, signatures or borders.
>
> Cao Cao: the man in the first cell of the attached portrait sheet, about thirty-five, short, sharp-eyed, black mustache and small pointed beard, dark blue robe.
> Dong Zhuo: huge and fat, in his fifties, heavy jowls, coarse beard, purple and black robe with a fur collar.
> Wang Yun: thin, in his fifties, gray beard, black official's hat, dark crimson robe.
> Lu Bu: tall, handsome, about thirty, purple-gold crown with two long pheasant plumes, red brocade robe over armor.

**`kn-1`**
> Night, a private banquet in the back hall of Wang Yun's house. Wang Yun and five or six old ministers sit on mats at low tables, weeping into their sleeves. Among them Cao Cao alone sits upright, head thrown back, clapping his hands and laughing. Lamplight falls on him. Untouched wine cups.

**`kn-3`**
> Daylight, a small private chamber. Dong Zhuo lies on a wide low couch with his back to us, face to the wall, a great mound under a purple robe. Behind him Cao Cao stands tense, slowly drawing the short jeweled blade. On the wall beyond the couch hangs a round polished bronze mirror, still dark. Nobody else is in the room.

**`kn-4`**
> The same chamber a heartbeat later, seen from beside the couch. A large round bronze mirror on the wall shows Cao Cao's reflection with the bare blade raised. Dong Zhuo has twisted around on the couch, eyes wide with rage, pointing at him. Cao Cao stands frozen, blade in hand, fear just breaking on his face. Through the open door behind him, small in the distance, Lu Bu leads up a horse.

## What the novel gives (三國演義, chapter 4)

| Detail | Text |
|---|---|
| Cao Cao claps and laughs while the others weep | 坐中一人撫掌大笑 |
| Dong Zhuo, too fat to sit for long, lies down facing the wall | 卓胖大不耐久坐，遂倒身而臥，轉面向內 |
| Dong Zhuo sees him in a mirror | 仰面看衣鏡中，照見曹操在背後拔刀 |
| The blade is over a foot long and set with jewels | 其刀長尺餘，七寶嵌飾 |
| Lu Bu is outside with the horse | 時呂布已牽馬至閣外 |

The blade is a short knife, not a long sword. The records have no such plot, and the notes on these shots already say so. Clothes, ages and room layouts are our own design.

## Show them in the film

The app is already set up for these three. Save the files, then set `ready:true` for `dz-kn-1`, `dz-kn-3` and `dz-kn-4` in `src/data/paintings.ts`. [illustrations.md](illustrations.md) explains the steps and lists the pictures the other sections need.

## Check before handing back

- Cao Cao looks like the same man in all three pictures and in his caption portrait. So does Dong Zhuo.
- The room, couch, mirror and blade match between `kn-3` and `kn-4`.
- At 1280 × 760, no face, hand, blade or mirror is cropped or behind the caption. Look at a phone width too.
- The mirror shows Cao Cao, and there is no lettering anywhere.
- `kn-5` returns to the map, and Cao Cao rides east from Luoyang.
- Types and all tests pass: `npx tsc --noEmit` and `npx tsx --test $(git ls-files -co --exclude-standard 'src/**/*.test.ts')`.

Other iconic scenes, such as Dong Zhuo hurling the halberd at Lu Bu, have briefs in [illustrations-quiet-scenes.md](illustrations-quiet-scenes.md).

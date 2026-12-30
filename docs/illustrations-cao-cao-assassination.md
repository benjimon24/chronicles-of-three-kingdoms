# Paint Cao Cao's attempt on Dong Zhuo

**Status:** open. It needs an agent or person who can generate images.

Moment 5 of the Dong Zhuo chapter (`dz-kn`, about 4:02 to 4:39) happens indoors, but the viewer sees only two flags at Luoyang on an empty map. Paint four pictures, one for each shot from `kn-1` to `kn-4`, and show them full screen behind the caption. `kn-5` stays on the map, because Cao Cao's ride east is worth seeing there.

If you can make only one, make `kn-4`, the mirror.

## Files

| Shot | Save as | What happens |
|---|---|---|
| `kn-1` | `public/assets/dong-zhuo/kn-1.png` | Cao Cao laughs at the weeping ministers |
| `kn-2` | `public/assets/dong-zhuo/kn-2.png` | Cao Cao takes Wang Yun's blade |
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
> Lu Bu: tall, handsome, about thirty, purple-gold crown with two long pheasant plumes, red brocade robe over armor.
> Wang Yun: thin, in his fifties, gray beard, black official's hat, dark crimson robe.

**`kn-1`**
> Night, a private banquet in the back hall of Wang Yun's house. Wang Yun and five or six old ministers sit on mats at low tables, weeping into their sleeves. Among them Cao Cao alone sits upright, head thrown back, clapping his hands and laughing. Lamplight falls on him. Untouched wine cups.

**`kn-2`**
> The same hall, later and darker. Wang Yun, solemn, holds out a short blade in both hands. Cao Cao takes hold of it, eyes fixed on it. The blade is about a foot long, its sheath set with seven bright jewels, and it catches the lamplight at the center of the picture. A cup of wine poured out on the floor as an oath.

**`kn-3`**
> Daylight, a small private chamber. Dong Zhuo lies on a wide low couch with his back to us, face to the wall, a great mound under a purple robe. Behind him Cao Cao stands tense, slowly drawing the short jeweled blade. On the wall beyond the couch hangs a round polished bronze mirror, still dark. Nobody else is in the room.

**`kn-4`**
> The same chamber a heartbeat later, seen from beside the couch. A large round bronze mirror on the wall shows Cao Cao's reflection with the bare blade raised. Dong Zhuo has twisted around on the couch, eyes wide with rage, pointing at him. Cao Cao stands frozen, blade in hand, fear just breaking on his face. Through the open door behind him, small in the distance, Lu Bu leads up a horse.

## What the novel gives (三國演義, chapter 4)

| Detail | Text |
|---|---|
| Cao Cao claps and laughs while the others weep | 坐中一人撫掌大笑 |
| He pours wine and swears an oath | 操瀝酒設誓 |
| Dong Zhuo, too fat to sit for long, lies down facing the wall | 卓胖大不耐久坐，遂倒身而臥，轉面向內 |
| Dong Zhuo sees him in a mirror | 仰面看衣鏡中，照見曹操在背後拔刀 |
| The blade is over a foot long and set with jewels | 其刀長尺餘，七寶嵌飾 |
| Lu Bu is outside with the horse | 時呂布已牽馬至閣外 |

The blade is a short knife, not a long sword. The records have no such plot, and the notes on these shots already say so. Clothes, ages and room layouts are our own design.

## Show them in the film

The app can show a picture over the map, but only one for each moment. These steps let a shot have its own.

1. In `src/engine/film.ts`, add to `Shot`:

```ts
  /** A painting shown instead of the map, for scenes that happen indoors. */
  art?:{src:string;alt:string};
```

2. In `src/engine/dongZhuoFilm.ts`, add this above `const shots`:

```ts
// Scenes that happen indoors, where the map has nothing to show.
const paintings:Record<string,string>={
  'kn-1':'Cao Cao laughs while Wang Yun and the ministers weep at a banquet.',
  'kn-2':'Wang Yun hands Cao Cao a short jeweled blade.',
  'kn-3':'Cao Cao draws the blade behind Dong Zhuo, who lies facing the wall.',
  'kn-4':'Dong Zhuo sees Cao Cao’s raised blade in a bronze mirror and turns on him.',
};
```

   In the object `shots` returns, replace `illustration:false,` with:

```ts
    illustration:shot.id in paintings,
    ...(shot.id in paintings&&{art:{src:`/assets/dong-zhuo/${shot.id}.png`,alt:paintings[shot.id]}}),
```

3. In `src/components/FilmPlate.tsx`, use the shot's picture first:

```ts
  const art=shot.art??moment.illustration, word=zh?'zh':'en';
```

4. In `src/engine/usePlayback.ts`, load the pictures early so none appears late. Add this below the effect that loads the next moment's illustration:

```ts
  useEffect(() => {
    for (const s of film?.shots ?? []) if (s.moment === shot?.moment && s.art) new Image().src = s.art.src;
  }, [shot?.moment]);
```

5. Add a test to `src/engine/dongZhuoFilm.test.ts` that every `art.src` exists under `public`, is a PNG at least 2.5 times as wide as it is high, and has alt text.

List only pictures that exist. A shot listed without its file shows a dark screen.

## Check before handing back

- Cao Cao looks like the same man in all four pictures and in his caption portrait. So do Dong Zhuo and Wang Yun.
- The room, couch, mirror and blade match between `kn-3` and `kn-4`.
- At 1280 × 760, no face, hand, blade or mirror is cropped or behind the caption. Look at a phone width too.
- The mirror shows Cao Cao, and there is no lettering anywhere.
- `kn-5` returns to the map, and Cao Cao rides east from Luoyang.
- Types and all tests pass: `npx tsc --noEmit` and `npx tsx --test $(git ls-files -co --exclude-standard 'src/**/*.test.ts')`.

The banquet with Diaochan (`dc`), the poisoning of Liu Bian (`ld-3`) and the killings at Lü Boshe's farm (`lu`) have the same problem and could be painted next in the same way. Ask the user first.

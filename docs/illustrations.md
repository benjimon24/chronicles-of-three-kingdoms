# Paint the Yellow Turban, Dong Zhuo and Cao Cao’s Revenge chapters

**Status:** open. It needs an agent or person who can generate images.

Each of the 44 sections in these three chapters needs one wide picture, like the ones the Guandu chapter already has. The app shows it on the section's title card, in the bar at the bottom and in the overview panel. Nineteen of them also fill the screen during the scene they show, such as the oath in the peach garden, so paint those with care.

Quiet scenes, where people talk and the map has nothing to show, have pictures of their own: four in Dong Zhuo section 5 (at the end of this file) and 49 across all the chapters, in [illustrations-quiet-scenes.md](illustrations-quiet-scenes.md). Paint the pictures in this file first.

Every picture already has a place waiting in the app. Until it is ready, the app shows a plain title card or the map.

## Add a picture

1. Paint it from the prompt below and save it at the path given.
2. In `src/data/paintings.ts`, change `ready:false` to `ready:true` for that picture. If you changed what the picture shows, change its `alt` text to match.
3. Run `npx tsx --test src/data/paintings.test.ts`. It fails if a file is missing, has the wrong shape, or was saved without being switched on.
4. Play the section and look at the picture on a wide screen and at phone width.

You can stop at any point: finished pictures appear, and the rest stay as they are. Suggested order: Dong Zhuo 10, 9, 16, 5 and 15, then Yellow Turbans 4 and 3, then Cao Cao’s Revenge 10, 9, 5 and 2, then the others.

## Rules for every picture

- PNG, 2172 × 724 pixels (3:1).
- A wide screen crops the sides, and the title or caption covers the bottom third. Keep faces, hands and important objects in the middle 60% of the width and the upper 60% of the height.
- No text, seals, signatures or borders. Banners stay blank.
- Show the moment before or after a killing, not the wound.
- The same person looks the same in every picture and in their caption portrait.

Give the generator two references: `public/assets/guandu/guandu-m3b-xuyou.png` for the painting style, and `public/assets/commanders.png` for the faces of Cao Cao, Liu Bei, Guan Yu, Yuan Shao and the others who are on it (`src/data/portraits.ts` lists who is in which cell). If `public/assets/commanders-dong-zhuo.png` exists by then, use its faces too. [portraits-dong-zhuo.md](portraits-dong-zhuo.md) describes that sheet.

Start every prompt with this:

> Match the style of the attached scene exactly: semi-realistic ink-and-color painting on woven silk, firm dark linework, flat shadows, a few strong colors, one warm light source. China, late Han dynasty, about 184 to 195 CE: clothes, armor and buildings of that time, low couches and floor mats, no chairs. A wide 3:1 picture. All faces and important objects sit in the middle 60% of the width and the upper 60% of the height. The outer edges and the bottom third hold only ground, walls, sky and shadow. No text, seals, signatures or borders. No gore.

Then add the lines for the people in the picture:

| Person | Looks |
|---|---|
| Cao Cao | About thirty-five, short, sharp-eyed, black mustache and small pointed beard, dark blue |
| Liu Bei | In his twenties, gentle face, large ears, thin mustache, green robe |
| Guan Yu | Very tall, red face, long black beard, green robe, crescent blade on a long pole |
| Zhang Fei | Powerful, round glaring eyes, bristling whiskers, dark armor, serpent spear |
| Yuan Shao | Tall and noble, about forty, golden armor or yellow robe |
| Dong Zhuo | Huge and fat, in his fifties, heavy jowls, coarse beard, purple and black, fur collar |
| Lu Bu | Tall, handsome, about thirty, purple-gold crown with two long pheasant plumes, red brocade over armor, halberd |
| Sun Jian | About thirty-five, broad face, short beard, bright red headcloth, silver armor |
| Wang Yun | Thin, in his fifties, gray beard, black official's hat, dark crimson robe |
| Diaochan | A woman in her twenties, calm and sad, modest layered robes in pale rose and ivory |
| Chen Gong | In his thirties, narrow face, neat small beard, gray-blue robe |
| Li Su | In his thirties, smooth and smiling, plum-colored robe |
| Cao Hong | About thirty, sturdy, short beard, plain blue |
| Hua Xiong | Towering, lean, wild short beard, dark iron helmet |
| He Jin | Heavy, in his forties, proud, general's robes in deep red |
| Liu Xie | A boy of nine, upright and serious, imperial yellow |
| Zhang Jue | About fifty, gaunt, long gray hair and beard, burning eyes, yellow robe and headscarf, staff |
| Huangfu Song | In his fifties, lean, gray beard, steady eyes, plain dark armor |
| Lu Zhi | In his fifties, very tall, scholar's cap, long beard, white and gray |

The clothes, ages and settings are our own design, apart from details the novel gives, such as Guan Yu's beard and red face.

## Yellow Turbans, chapter 1

### 1. Zhang Jue Wins the People
`public/assets/yellow-turbans/zj.png`

> A dusty village yard at golden hour. Zhang Jue, in a yellow robe, hands a bowl of charmed water to a sick farmer. Dozens of ragged villagers kneel around them, faces full of hope. Paper charms hang from a staff.

### 2. Tang Zhou Betrays the Plot
`public/assets/yellow-turbans/pl.png`

> Night in a government office in Luoyang. Tang Zhou, sweating and afraid, kneels and holds out a folded secret letter to stern court officials. Guards with torches already move toward the door.

### 3. The Yellow Turbans Rise
`public/assets/yellow-turbans/ri.png`

> A hilltop at sunrise. Zhang Jue raises his staff before an endless crowd of peasants in yellow headscarves, armed with hoes, spears and clubs. Yellow banners stream. Smoke rises from a distant town.

### 4. Three Strangers Swear to Die Together
`public/assets/yellow-turbans/pg.png`

> A peach garden in full pink blossom. Liu Bei, Guan Yu and Zhang Fei kneel side by side before a low altar with incense, hands clasped, petals falling. Solemn and warm.

### 5. Huangfu Song Burns His Way Out
`public/assets/yellow-turbans/cs.png`

> Night, strong wind. Huangfu Song charges on horseback out of a town gate, drums and torches behind him, as fire races through a rebel camp of straw huts. Rebels in yellow headscarves run.

### 6. Lu Zhi Refuses the Bribe
`public/assets/yellow-turbans/lz.png`

> A cold road. Lu Zhi, dignified and upright, sits locked in a wooden prison cart between guards. Liu Bei reaches toward him in grief. Behind, Guan Yu holds back a furious Zhang Fei.

### 7. The Brothers Save Dong Zhuo
`public/assets/yellow-turbans/dz.png`

> Evening at an army tent after battle. Dong Zhuo turns his broad back in contempt. Liu Bei, Guan Yu and Zhang Fei, dusty from saving his life, stand insulted. Zhang Fei grips his sword.

### 8. Huangfu Song Hunts Down the Zhang Brothers
`public/assets/yellow-turbans/gz.png`

> First light, mist on the ground. Huangfu Song leads a wall of armored cavalry into a rebel camp that is only just waking. Yellow banners topple.

### 9. Sun Jian Takes the Wall at Wan
`public/assets/yellow-turbans/wn.png`

> Sun Jian, bright red headcloth, stands alone on top of a high city wall, sword swinging, the first man up. Ladders and climbing soldiers below. Defenders in yellow headscarves recoil.

### 10. Huangfu Song Refuses the Throne
`public/assets/yellow-turbans/ht.png`

> Lamplight in a commander’s tent. The adviser Yan Zhong leans in, urging, one hand toward a map of the empire. Huangfu Song, troubled, turns away with a raised palm.

### 11. Zhang Fei Flogs the Inspector
`public/assets/yellow-turbans/in.png`

> A county yard. Zhang Fei, roaring, whips a plump official tied to a hitching post with willow branches. Broken switches on the ground. Liu Bei runs up to stop him. Townspeople stare. No blood.

### 12. The Emperor Dies and the Palace Splits
`public/assets/yellow-turbans/su.png`

> A dark palace hall hung with white mourning cloth. He Jin and Yuan Shao, armored, stand with soldiers before the emperor’s coffin. A frightened boy in white is led forward. Eunuchs shrink into the shadows.

## Dong Zhuo, chapter 2

### 1. He Jin Calls In the Wolf
`public/assets/dong-zhuo/hj.png`

> Dusk. He Jin, proud and unguarded, walks alone through a tall palace gate. In the shadows inside, eunuchs in dark robes wait with hidden blades. The gate begins to close behind him.

### 2. A Boy Faces Down Dong Zhuo
`public/assets/dong-zhuo/px.png`

> Dawn on bare hills. Liu Xie, a nine-year-old boy in a torn, muddy robe, sits straight on a small horse and stares up at Dong Zhuo, huge on a warhorse. The older boy emperor weeps behind him. A frontier army fills the ridge.

### 3. Lu Bu Sells His Father
`public/assets/dong-zhuo/lb.png`

> Night outside a tent. Lu Bu runs his hand along the neck of Red Hare, a magnificent glowing red horse, his face lit with greed. Beside him Li Su smiles and opens a chest of gold and pearls.

### 4. Yuan Shao Draws His Sword
`public/assets/dong-zhuo/ys.png`

> A palace banquet hall. Yuan Shao and Dong Zhuo face each other with drawn swords over scattered dishes. Ministers freeze. Lu Bu looms behind Dong Zhuo with his halberd.

### 5. Cao Cao’s Seven-Star Blade
`public/assets/dong-zhuo/kn.png`

> Daylight in a private chamber. Cao Cao kneels, sweat on his brow, and holds up a short jeweled blade in both hands as if it were a gift. Dong Zhuo leans from his couch, suspicious, reaching for it. Lu Bu stands in the doorway.

### 6. Cao Cao Kills His Host
`public/assets/dong-zhuo/lu.png`

> A farm kitchen at night. Cao Cao and Chen Gong, swords drawn, stand frozen with horror as their lantern shows a pig tied up for slaughter beside a sharpened knife. No bodies.

### 7. The Lords Rise
`public/assets/dong-zhuo/ld.png`

> A tall earthen altar under a storm-lit sky. Yuan Shao, in golden armor, raises a bowl of wine and swears. Lords in armor look up, some in tears. A forest of banners, all blank.

### 8. Sun Jian’s Red Headcloth
`public/assets/dong-zhuo/sj.png`

> Midnight. Sun Jian gallops through his burning camp, his red headcloth the brightest thing in the picture. Behind him Hua Xiong and his riders follow it like a beacon.

### 9. Guan Yu and the Warm Wine
`public/assets/dong-zhuo/ww.png`

> Inside the lords’ great tent. Guan Yu strides in from the daylight, long crescent blade in hand. In front, a small cup of wine still steams on a tray. Cao Cao smiles. The lords stare. No severed head.

### 10. Three Brothers Fight Lu Bu
`public/assets/dong-zhuo/hl.png`

> Below a mountain pass. Lu Bu on Red Hare whirls at the center with his halberd. Zhang Fei with a serpent spear, Guan Yu with his crescent blade and Liu Bei with twin swords circle him. Dust everywhere, armies watching.

### 11. Dong Zhuo Burns Luoyang
`public/assets/dong-zhuo/bl.png`

> Night. A vast capital burns, palace roofs collapsing. In front, soldiers drive a long column of families away on foot. An old man looks back.

### 12. Cao Hong Gives Up His Horse
`public/assets/dong-zhuo/ch.png`

> Moonlight. Cao Hong, armor thrown off, wades chest-deep across a wide river with the wounded Cao Cao on his back, an arrow in Cao Cao’s shoulder. Riders with torches on the far bank. Arrows strike the water.

### 13. Sun Jian Takes Luoyang
`public/assets/dong-zhuo/sl.png`

> Gray morning. Sun Jian kneels in tears among the blackened columns of the imperial temple, helmet beside him. His soldiers clear the rubble. Nobody else in the dead city.

### 14. The Jade Seal
`public/assets/dong-zhuo/js.png`

> Night beside a palace well. Sun Jian holds up a square jade seal with one gold-mended corner, its pale glow on his face. The officer Cheng Pu leans in to whisper. Torches behind them. No readable writing on the seal.

### 15. Diaochan Turns Father Against Son
`public/assets/dong-zhuo/dc.png`

> A garden pavilion by a lotus pond. Diaochan, in modest layered robes, turns away in tears. Lu Bu reaches for her hand, his halberd leaning on the rail. Far behind, Dong Zhuo appears at the garden gate.

### 16. Lu Bu Kills Dong Zhuo
`public/assets/dong-zhuo/kd.png`

> The palace gate. Dong Zhuo has fallen from his carriage, robe torn open over hidden armor, one arm raised. Lu Bu steps from behind the carriage and levels his halberd at him. The instant before the blow. No blood.

### 17. Wang Yun Will Not Run
`public/assets/dong-zhuo/wy.png`

> A tall gate tower at dusk. Wang Yun stands calm at the rail beside the frightened boy emperor and looks down at an army with torches. Part of the city burns behind them.

## Four indoor scenes in Dong Zhuo, section 5

These cover the map while the scene plays, so they need their own pictures as well as the section picture above. Their prompts are in [illustrations-cao-cao-assassination.md](illustrations-cao-cao-assassination.md).

| Scene | Save as |
|---|---|
| Cao Cao laughs at the weeping ministers | `public/assets/dong-zhuo/kn-1.png` |
| Cao Cao takes Wang Yun's blade | `public/assets/dong-zhuo/kn-2.png` |
| Cao Cao draws behind Dong Zhuo's back | `public/assets/dong-zhuo/kn-3.png` |
| Dong Zhuo sees him in the mirror | `public/assets/dong-zhuo/kn-4.png` |

## Cao Cao’s Revenge, chapter 3

Xu Chu and Dian Wei are not on the portrait sheet. Both are giants. Dian Wei has a wild beard and carries two iron halberds. Xu Chu is broader and heavier, with a plain round face and a sword. Keep each of them the same in every picture.

### 1. Cao Cao Wins an Army
`public/assets/cao-cao-revenge/ar.png`

> Evening in an army camp. Cao Cao, bareheaded, kneels in tears before a life-size carved wooden figure of a warrior, with incense smoke rising. Battered soldiers stand behind him. In the far distance, a huge dark mass of rebels with yellow headscarves.

### 2. Cao Cao Gathers His Men
`public/assets/cao-cao-revenge/mh.png`

> A gale sweeps an army camp. Dian Wei, a giant, stands like a rock and holds a towering flagpole upright with one hand while soldiers stumble around him. Two iron halberds stick in the ground beside him. Cao Cao stares in delight. The flag is blank.

### 3. Cao Cao’s Father Is Murdered
`public/assets/cao-cao-revenge/fa.png`

> Night, heavy rain. A ruined country temple with warm lamplight in the doorway, where old Cao Song sits with his family. In front, Zhang Kai, soaked, one hand on his sword, looks from the lit door to a line of carts piled with chests. No violence.

### 4. Cao Cao Ravages Xu Province
`public/assets/cao-cao-revenge/xz.png`

> Cao Cao on horseback in white mourning clothes over armor, his face hard with grief. Blank white banners fill the sky behind him. Smoke on the horizon. In front, a farming family runs with a child and a bundle. No bodies.

### 5. Taishi Ci Rides Through an Army
`public/assets/cao-cao-revenge/bh.png`

> Taishi Ci on a galloping horse, twisting in the saddle with his bow fully drawn, spear across his lap. A wide ring of rebels in yellow headscarves pulls back from him in fear. A walled city behind. Dust and morning light.

### 6. Liu Bei Comes to Save Xu
`public/assets/cao-cao-revenge/lx.png`

> A hall in a besieged city, lamplight. White-bearded Tao Qian holds out a square bronze seal in both hands. Liu Bei steps back with raised palms. Guan Yu and Zhang Fei stand behind him, surprised. No readable writing on the seal.

### 7. Lu Bu Steals Cao Cao’s Home
`public/assets/cao-cao-revenge/lb.png`

> Lu Bu on Red Hare rides in through an open city gate, halberd on his shoulder. Local officials bow on both sides. Chen Gong rides behind him, watchful. Zhang Miao stands at the gate and cannot look up.

### 8. Liu Bei Says No Again
`public/assets/cao-cao-revenge/of.png`

> A country road at dawn with willow trees. Liu Bei holds the hand of young Zhao Yun, who stands beside a white horse. Both are close to tears. A few riders wait at a distance.

### 9. Dian Wei Counts to Five
`public/assets/cao-cao-revenge/pw.png`

> Dawn on a battlefield. Dian Wei on foot, huge and calm, walks forward through a rain of arrows with a bundle of short halberds, his arm drawn back to throw. Riders charge at him only a few steps away. Cao Cao looks on from behind.

### 10. Puyang Burns Around Cao Cao
`public/assets/cao-cao-revenge/pb.png`

> A city street on fire at night. Cao Cao on a horse, hiding his face behind his raised sleeve. Lu Bu on Red Hare has stopped beside him and taps his helmet with the shaft of his halberd. Neither is hurt. Smoke and sparks everywhere.

### 11. Cao Cao Plays Dead
`public/assets/cao-cao-revenge/pd.png`

> A camp hung with white mourning cloth, soldiers wailing around a closed coffin. At the front, half hidden behind a tent flap, Cao Cao with a bandaged hand watches and smiles.

### 12. Tao Qian’s Third Offer
`public/assets/cao-cao-revenge/tq.png`

> A dim bedroom. Tao Qian, very old and thin, lies on a low bed and points to his own heart. Liu Bei kneels beside him, head bowed, holding his other hand. A square seal rests on a cloth. No readable writing.

### 13. Dian Wei Meets His Match
`public/assets/cao-cao-revenge/xc.png`

> Sunset by a marsh. Two giants on horseback fight: Dian Wei with twin iron halberds, Xu Chu with a broad sword. Both horses are lathered and sinking to their knees. Cao Cao watches from a small rise, fascinated.

### 14. Cao Cao Takes His Home Back
`public/assets/cao-cao-revenge/dt.png`

> A burning wood full of blank flags with nobody in it. Lu Bu on Red Hare reins in hard, realizing his mistake. Behind him, soldiers pour over a long earth dike, led by Xu Chu and Dian Wei. Ripe wheat fields all around.

### 15. Liu Bei Lets the Wolf In
`public/assets/cao-cao-revenge/wl.png`

> A hall. Liu Bei holds out a square seal with an open, kind face. Lu Bu has half reached for it and stopped, his eyes on Guan Yu and Zhang Fei, who glare at him over Liu Bei’s shoulders. No readable writing on the seal.

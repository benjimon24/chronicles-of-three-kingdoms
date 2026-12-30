# Paint the story chapters

**Status:** open. It needs an agent or person who can generate images.

These 38 wide pictures each show an iconic moment of the story, like the ones the Guandu chapter already has. The app shows each one on its section's title card, in the bar at the bottom and in the overview panel. Some also fill the screen while that moment plays, such as the oath in the peach garden. The other sections keep a plain title card, so the section numbers below skip.

Thirteen more iconic scenes have pictures of their own: three in Dong Zhuo section 5 (at the end of the Dong Zhuo chapter below) and ten in [illustrations-quiet-scenes.md](illustrations-quiet-scenes.md). A scene does not need a picture just because little happens on the map.

Every picture already has a place waiting in the app. Until it is ready, the app shows a plain title card or the map.

## Add a picture

1. Paint it from the prompt below and save it at the path given.
2. In `src/data/paintings.ts`, change `ready:false` to `ready:true` for that picture. If you changed what the picture shows, change its `alt` text to match.
3. Run `npx tsx --test src/data/paintings.test.ts`. It fails if a file is missing, has the wrong shape, or was saved without being switched on.
4. Play the section and look at the picture on a wide screen and at phone width.

You can stop at any point: finished pictures appear, and the rest stay as they are. Suggested order: Dong Zhuo 10, 9, 16, 5 and 15, then Yellow Turbans 4 and 3, then The Sleeping Dragon 21, 20, 9, 3 and 8, then The Fall of Lu Bu 14, 9, 3, 21 and 1, then The Emperor and the Tigers 14, 16, 11 and 9, then Cao Cao’s Revenge 10, 9, 5 and 3, then the thirteen iconic scenes, then the others.

## Rules for every picture

- PNG, 2172 × 724 pixels (3:1).
- A wide screen crops the sides, and the title or caption covers the bottom third. Keep faces, hands and important objects in the middle 60% of the width and the upper 60% of the height.
- No text, seals, signatures or borders. Banners stay blank.
- Show the moment before or after a killing, not the wound.
- The same person looks the same in every picture and in their caption portrait.

Give the generator two references: `public/assets/guandu/guandu-m3b-xuyou.png` for the painting style, and `public/assets/commanders.png` for the faces of Cao Cao, Liu Bei, Guan Yu, Yuan Shao and the others who are on it (`src/data/portraits.ts` lists who is in which cell). If `public/assets/commanders-dong-zhuo.png` exists by then, use its faces too. [portraits-dong-zhuo.md](portraits-dong-zhuo.md) describes that sheet.

Start every prompt with this:

> Match the style of the attached scene exactly: semi-realistic ink-and-color painting on woven silk, firm dark linework, flat shadows, a few strong colors, one warm light source. China, late Han dynasty, about 184 to 208 CE: clothes, armor and buildings of that time, low couches and floor mats, no chairs. A wide 3:1 picture. All faces and important objects sit in the middle 60% of the width and the upper 60% of the height. The outer edges and the bottom third hold only ground, walls, sky and shadow. No text, seals, signatures or borders. No gore.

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
| Dian Wei | Huge, in his thirties, thick beard, small fierce eyes, plain dark clothes, twin iron halberds |
| Taishi Ci | About thirty, tall, fine beard, long arms, a bow, two short halberds on his back |
| Sun Ce | Twenty, very handsome and laughing, red cloak, silver armor |
| Ji Ling | About forty, heavy, thick mustache, dark yellow armor, three-pointed blade |
| Xiahou Dun | About thirty-five, broad, fierce, short thick beard, dark blue armor. One-eyed after The Fall of Lu Bu 3, with a black patch over the left eye |
| Zhang Liao | About thirty, lean, steady eyes, neat mustache, dark armor |
| Zhao Yun | About thirty-five, handsome, broad-shouldered, clean face, silver-white armor, long spear |
| Zhuge Liang | Twenty-seven, very tall, fine pale face, light robe, silk headband, feather fan |
| Zhang Jue | About fifty, gaunt, long gray hair and beard, burning eyes, yellow robe and headscarf, staff |
| Huangfu Song | In his fifties, lean, gray beard, steady eyes, plain dark armor |
| Lu Zhi | In his fifties, very tall, scholar's cap, long beard, white and gray |

The clothes, ages and settings are our own design, apart from details the novel gives, such as Guan Yu's beard and red face.

## Yellow Turbans, chapter 1

### 3. The Yellow Turbans Rise
`public/assets/yellow-turbans/ri.png`

> A hilltop at sunrise. Zhang Jue raises his staff before an endless crowd of peasants in yellow headscarves, armed with hoes, spears and clubs. Yellow banners stream. Smoke rises from a distant town.

### 4. Three Strangers Swear to Die Together
`public/assets/yellow-turbans/pg.png`

> A peach garden in full pink blossom. Liu Bei, Guan Yu and Zhang Fei kneel side by side before a low altar with incense, hands clasped, petals falling. Solemn and warm.

### 11. Zhang Fei Flogs the Inspector
`public/assets/yellow-turbans/in.png`

> A county yard. Zhang Fei, roaring, whips a plump official tied to a hitching post with willow branches. Broken switches on the ground. Liu Bei runs up to stop him. Townspeople stare. No blood.

## Dong Zhuo, chapter 2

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

### 14. The Jade Seal
`public/assets/dong-zhuo/js.png`

> Night beside a palace well. Sun Jian holds up a square jade seal with one gold-mended corner, its pale glow on his face. The officer Cheng Pu leans in to whisper. Torches behind them. No readable writing on the seal.

### 15. Diaochan Turns Father Against Son
`public/assets/dong-zhuo/dc.png`

> A garden pavilion by a lotus pond. Diaochan, in modest layered robes, turns away in tears. Lu Bu reaches for her hand, his halberd leaning on the rail. Far behind, Dong Zhuo appears at the garden gate.

### 16. Lu Bu Kills Dong Zhuo
`public/assets/dong-zhuo/kd.png`

> The palace gate. Dong Zhuo has fallen from his carriage, robe torn open over hidden armor, one arm raised. Lu Bu steps from behind the carriage and levels his halberd at him. The instant before the blow. No blood.

## Three indoor scenes in Dong Zhuo, section 5

Cao Cao’s attempt on Dong Zhuo is the best-known scene here, so these three cover the map as it plays. Their prompts are in [illustrations-cao-cao-assassination.md](illustrations-cao-cao-assassination.md).

| Scene | Save as |
|---|---|
| Cao Cao laughs at the weeping ministers | `public/assets/dong-zhuo/kn-1.png` |
| Cao Cao draws behind Dong Zhuo's back | `public/assets/dong-zhuo/kn-3.png` |
| Dong Zhuo sees him in the mirror | `public/assets/dong-zhuo/kn-4.png` |

## Cao Cao’s Revenge, chapter 3

Xu Chu and Dian Wei are not on the portrait sheet. Both are giants. Dian Wei has a wild beard and carries two iron halberds. Xu Chu is broader and heavier, with a plain round face and a sword. Keep each of them the same in every picture.

### 2. Cao Cao Gathers His Men
`public/assets/cao-cao-revenge/mh.png`

> A gale sweeps an army camp. Dian Wei, a giant, stands like a rock and holds a towering flagpole upright with one hand while soldiers stumble around him. Two iron halberds stick in the ground beside him. Cao Cao stares in delight. The flag is blank.

### 3. Cao Cao’s Father Is Murdered
`public/assets/cao-cao-revenge/fa.png`

> A hall by day. Cao Cao has collapsed to the floor on one arm, mouth open in a cry, his other hand clawing at the mat. Officers rush in to hold him. A messenger, soaked and muddy, kneels with his head down. A bowl lies broken. Beyond the door, rain.

### 4. Cao Cao Ravages Xu Province
`public/assets/cao-cao-revenge/xz.png`

> Cao Cao on horseback in white mourning clothes over armor, his face hard with grief. Blank white banners fill the sky behind him. Smoke on the horizon. In front, a farming family runs with a child and a bundle. No bodies.

### 5. Taishi Ci Rides Through an Army
`public/assets/cao-cao-revenge/bh.png`

> Taishi Ci on a galloping horse, twisting in the saddle with his bow fully drawn, spear across his lap. A wide ring of rebels in yellow headscarves pulls back from him in fear. A walled city behind. Dust and morning light.

### 9. Dian Wei Counts to Five
`public/assets/cao-cao-revenge/pw.png`

> Dawn on a battlefield. Dian Wei on foot, huge and calm, walks forward through a rain of arrows with a bundle of short halberds, his arm drawn back to throw. Riders charge at him only a few steps away. Cao Cao looks on from behind.

### 10. Puyang Burns Around Cao Cao
`public/assets/cao-cao-revenge/pb.png`

> A city street on fire at night. Cao Cao on a horse, hiding his face behind his raised sleeve. Lu Bu on Red Hare has stopped beside him and taps his helmet with the shaft of his halberd. Neither is hurt. Smoke and sparks everywhere.

### 12. Tao Qian’s Third Offer
`public/assets/cao-cao-revenge/tq.png`

> A dim bedroom. Tao Qian, very old and thin, lies on a low bed and points to his own heart. Liu Bei kneels beside him, head bowed, holding his other hand. A square seal rests on a cloth. No readable writing.

### 13. Dian Wei Meets His Match
`public/assets/cao-cao-revenge/xc.png`

> Sunset by a marsh. Two giants on horseback fight: Dian Wei with twin iron halberds, Xu Chu with a broad sword. Both horses are lathered and sinking to their knees. Cao Cao watches from a small rise, fascinated.

## The Emperor and the Tigers, chapter 4

### 9. Brothers Are Like Hands and Feet
`public/assets/emperor-and-tigers/lm.png`

> An army camp by a river at dusk. Zhang Fei, on his knees and in tears, has drawn his sword to kill himself. Liu Bei has thrown his arms around him and is pulling the sword away. The blade is well clear of both of them. Guan Yu stands behind them, one hand half raised. No wound, no blood.

### 11. Sun Ce Meets Taishi Ci
`public/assets/emperor-and-tigers/st.png`

> A bare hillside under storm clouds. Two young warriors have dragged each other off their horses and wrestle in torn war robes. Sun Ce holds a short halberd he has just pulled from Taishi Ci’s back. Taishi Ci holds up Sun Ce’s helmet as a shield. Both grin with effort. Two spears lie on the grass, and two loose horses run behind.

### 14. Lu Bu Shoots the Halberd
`public/assets/emperor-and-tigers/ha.png`

Also fills the screen during the shot. Caption over it: The novel sings: “The bow opens like the autumn moon. The arrow falls like a shooting star.” It strikes the little blade.

> Seen from behind and beside Lu Bu, who stands in front of a tent with his great bow bent into a full circle. Far off, at the camp gate, a single halberd stands upright in the ground, and the arrow is already flying toward the small crescent blade on its side. Liu Bei, palms pressed together, and Ji Ling, mouth open, watch from a low table with wine cups. Soldiers of two armies line both sides, silent.

### 16. Dian Wei Holds the Gate
`public/assets/emperor-and-tigers/wc.png`

Also fills the screen while he fights. Caption over it: Spears come at him like reeds. He cuts down twenty men until the sword breaks. Then he grabs two soldiers, one in each hand, and swings them.

> Night, a wooden camp gate, tents burning behind. Dian Wei, without armor, fills the gateway. He has lifted two struggling soldiers off the ground, one in each hand, as weapons. A broken sword lies at his feet. A half circle of spearmen shrinks back from him. No blood or wounds.

## The Fall of Lu Bu, chapter 5

In this chapter Cao Cao is in his mid-forties and Liu Bei is in his late thirties. Keep their faces and colors the same, only older. All five pictures also fill the screen during their shot.

### 1. Cao Cao Cuts His Hair
`public/assets/fall-of-lu-bu/ha.png`

Caption over it: His men grab his arm. Cao Cao cuts off his hair instead: “My hair, for now, in place of my head.”

> Early summer sun over ripe wheat. Cao Cao, on foot, has pulled his long hair loose with one hand and cuts through it with his sword. Beside him lies a wide patch of flattened wheat, and his horse is held by a frightened groom. Officers reach out to stop him. Farmers and ranks of soldiers stare.

### 3. Xiahou Dun Swallows His Eye
`public/assets/fall-of-lu-bu/ey.png`

Caption over it: “My father’s seed, my mother’s blood! I will not throw it away!” he shouts, and swallows it.

> A battlefield full of dust. Xiahou Dun on a rearing horse, his left hand clamped over his left eye, his right fist holding up a long arrow. He roars at the enemy. Horsemen on both sides pull back in horror. The hand hides the wound completely. Show no eye on the arrow and no blood.

### 9. White Gate Tower
`public/assets/fall-of-lu-bu/wg.png`

Caption over it: “Have you forgotten Ding Yuan and Dong Zhuo?” says Liu Bei.

> The open upper floor of a city gate tower in winter, with floodwater shining below. Lu Bu kneels, bound tightly with ropes, his plumed crown gone, and looks up with hope. Cao Cao sits on a low couch, thinking, and has turned to Liu Bei beside him. Liu Bei looks calmly at Lu Bu. Guan Yu and Zhang Fei stand behind Liu Bei.

### 14. Plum Wine and Thunder
`public/assets/fall-of-lu-bu/pw.png`

Caption over it: “There are only two heroes in the world: you and I.”

> A small open pavilion in a garden of green plum trees under black storm clouds. A low table holds a dish of green plums and a steaming wine pot. Cao Cao leans forward and points at Liu Bei, smiling, with his other hand on his own chest. Liu Bei has gone still, chopsticks slipping from his fingers. A first flash of lightning lights the clouds.

### 21. Guan Yu’s Three Conditions
`public/assets/fall-of-lu-bu/tc.png`

Caption over it: “You saved my life once. How could I not save yours?”

> Dawn on a small bare hill ringed by campfires and soldiers. Guan Yu, tired and upright, stands beside his horse with his crescent blade. Zhang Liao has climbed the slope alone, has thrown his sword on the grass and holds out his empty hands. Smoke rises from a walled city on the plain behind them.

## The Sleeping Dragon, chapter 7

In this chapter Liu Bei is in his late forties, Guan Yu and Zhang Fei are in their forties, and Cao Cao is in his early fifties. Keep their faces and colors the same, only older. All five pictures also fill the screen during their shot.

### 3. The Horse Leaps the Tan Stream
`public/assets/sleeping-dragon/ts.png`

Caption over it: “Dilu, Dilu! Today you have killed me!” The horse rises out of the water and leaps to the far bank.

> A wide, fast stream below a city wall in winter. A white horse with dark marks like tears under its eyes bursts out of the water in a huge leap, water streaming from its legs. Liu Bei clings to its neck, his green robe soaked. On the bank behind, a dozen riders with bows pull up and stare.

### 8. Two Visits in the Snow
`public/assets/sleeping-dragon/sn.png`

Caption over it: An old man rides over the bridge on a donkey, singing of the snow. Liu Bei jumps down and bows. It is Zhuge Liang’s father-in-law.

> Heavy snow over low hills, bamboo and one thatched house. An old man in a warm hood and fox-fur coat rides a donkey over a small wooden bridge, and a boy walks behind him with a gourd of wine. Liu Bei, in a snow-covered cloak, has got off his horse and bows deeply to him. Guan Yu and Zhang Fei wait behind with the horses, cold and impatient.

### 9. The Plan at Longzhong
`public/assets/sleeping-dragon/lz.png`

Caption over it: Zhuge Liang is at home, and asleep. Do not wake him, says Liu Bei, and stands at the foot of the steps.

> Early spring light on a simple thatched house with its front open. Inside, Zhuge Liang sleeps on a mat with his back half turned, a feather fan beside him and scrolls around him. At the foot of the steps Liu Bei stands perfectly still with folded hands. At the gate behind him Zhang Fei is furious, and Guan Yu holds his arm.

### 20. Zhao Yun Rides Through an Army
`public/assets/sleeping-dragon/rd.png`

Caption over it: “A tiger! I want him alive.”

> A dusty plain full of soldiers and fallen banners. Zhao Yun on a white horse gallops straight toward us, a long spear in one hand and a bright sword in the other. A sleeping baby’s face shows at the open top of his silver breastplate. Spearmen on both sides fall back from him. Far behind, on a hill, a small figure in dark blue watches under a parasol.

### 21. Zhang Fei Holds the Bridge
`public/assets/sleeping-dragon/br.png`

Caption over it: “I am Zhang Fei of Yan! Who dares fight me to the death?”

> A plain wooden bridge over a narrow river. Zhang Fei, alone on a black horse in the middle of it, roars with his whiskers bristling and his serpent spear level. Behind him a great cloud of dust rises from a wood. On the near bank the front rank of a cavalry army shies back, horses rearing, men covering their ears.

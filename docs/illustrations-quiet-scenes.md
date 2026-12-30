# Paint the quiet scenes

**Status:** open. It needs an agent or person who can generate images.

In some scenes people only talk, swear or grieve, and the map has nothing to show. A full-screen picture replaces the map while such a scene plays. These 49 pictures are for those scenes. Each one already has a place waiting in the app, and the map stays until it is ready.

Read [illustrations.md](illustrations.md) first. Its size, composition and style rules, opening prompt and table of people apply here too.

## Add a picture

1. Paint it from the prompt below and save it at the path given.
2. In `src/data/paintings.ts`, find its entry under `scenePaintings` and change `ready:false` to `ready:true`. If you changed what the picture shows, change its `alt` text to match.
3. Run `npx tsx --test src/data/paintings.test.ts`.
4. Play the scene. The caption covers the bottom of the picture, so check that no face or hand is behind it, on a wide screen and at phone width.

You can stop at any point.

## Paint these first

The section pictures in illustrations.md come before these, because 19 of them also fill a quiet scene, including the oath in the peach garden. After those, start with the 13 strongest scenes here:

1. Three strangers share a table (`yt-pg-guest`)
2. Lu Bu comes for his father (`dz-lb-4`)
3. Chen Gong frees Cao Cao (`dz-lu-2`)
4. “Better I wrong the world” (`dz-lu-7`)
5. Liu Bian says farewell (`dz-ld-3`)
6. Cao Cao pours the wine (`dz-ww-2`)
7. Wang Yun kneels to Diaochan (`dz-dc-2`)
8. Dong Zhuo throws the halberd (`dz-dc-6`)
9. Wang Yun will not run (`dz-wy-5`)
10. Cao Cao learns that his father is dead (`cc-fa-5`)
11. Chen Gong pleads for the people (`cc-xz-2`)
12. Cao Cao laughs at his burns (`cc-pb-10`)
13. Guan Yu comes back to Liu Bei (`guandu-return-5`)

Then do the ones marked “next”, then “later”.

## People who are not in the main table

Keep each of them the same in every picture.

| Person | Looks |
|---|---|
| Emperor Ling | About thirty, soft and pale, thin mustache, imperial black and red |
| Zhang Rang | Old, beardless, smooth face, narrow eyes, dark silk robe, eunuch's tall cap |
| Zhang Bao, Zhang Liang | Zhang Jue's younger brothers, in their forties, black beards, yellow headscarves |
| Ding Yuan | About fifty, stern, gray beard, general's robes in brown |
| Liu Bian | Fourteen, slight, frightened, imperial yellow or plain white |
| Li Ru | About forty, lean, thin beard, gray and black robe |
| Yuan Shu | In his thirties, handsome, haughty, rich yellow robe |
| Tao Qian | Past sixty, thin, white beard, brown official's robe |
| Kong Rong | About forty, gentle scholar, neat beard, blue-green robe |
| Taishi Ci | In his late twenties, tall, long arms, fine beard, two bows |
| Zhang Miao | In his forties, kind face, short beard, dark green robe |
| Cheng Yu | Over fifty, very tall, splendid long beard, gray robe |
| Dian Wei | A giant with a wild beard and two iron halberds |
| Xu Chu | A giant, broader and heavier, plain round face, sword |
| Ju Shou, Tian Feng | Advisers past fifty, gray beards. Ju Shou wears dark blue, Tian Feng wears brown and leans on a staff |

Zhang Liao, Xun Yu and Guo Jia are on the portrait sheet.

## Yellow Turbans, chapter 1

### Emperor Ling calls his eunuchs father and mother
`public/assets/yellow-turbans/zj-2.png` · later

Section 1. Caption over it: Emperor Ling lets his eunuchs sell offices and rob the people. “Zhang Rang is my father. Zhao Zhong is my mother,” he says.

> A rich palace room at night. Emperor Ling, soft and about thirty, lounges on a low couch with a wine cup and smiles up at two old, beardless eunuchs in dark silk, who stand over him like parents. Behind them a servant carries in a chest of coins. In the doorway a thin official waits with a petition nobody looks at.

### Zhang Jue and his brothers set the day
`public/assets/yellow-turbans/pl-2.png` · next

Section 2. Caption over it: “The hardest thing to win is the people’s hearts. We have them,” Zhang Jue tells his brothers. They set the day for the rising.

> Night in a farmhouse. Zhang Jue and his two younger brothers, Zhang Bao and Zhang Liang, lean close over a low table with one oil lamp. All wear yellow headscarves. Zhang Jue lays his palm flat on the table: the decision is made. Through the open door, small and far off, hundreds of campfires.

### The emperor finds traitors among his eunuchs
`public/assets/yellow-turbans/ri-4.png` · next

Section 3. Caption over it: The emperor learns that eunuchs were in the plot. He rages at them: “You were dealing with Zhang Jue. Should I have your heads?”

> A throne hall. Emperor Ling has jumped to his feet and points down in rage. A row of eunuchs in dark silk throw themselves flat before him, foreheads on the floor. One of them, Zhang Rang, lifts his eyes a little: afraid, and already calculating.

### Three strangers share a table
`public/assets/yellow-turbans/pg-guest.png` · first · fills 2 scenes in a row

Section 4. Captions over it: Liu Bei sees no ordinary man. He gives Guan Yu a seat and tells him his hopes. Guan Yu is overjoyed to find a cause. / Liu Bei has a royal name and a cause. Zhang Fei has the money. Guan Yu has already risked his life for the weak.

> A village inn at dusk, warm light. Liu Bei, in a plain worn robe, pours wine for Guan Yu, who has just sat down, his great height filling the room. Zhang Fei slaps the low table and laughs. Straw mats and sandals for sale lie beside Liu Bei. They are strangers becoming friends.

### Lu Zhi refuses a bribe
`public/assets/yellow-turbans/lz-3.png` · later

Section 6. Caption over it: The emperor’s eunuch Zuo Feng wants a bribe. Lu Zhi says: “My men are short of food. Where would I find money to please an envoy?”

> A commander’s tent by day, siege ladders outside. The eunuch Zuo Feng, plump, in fine silk, smiles and holds out an open palm. Lu Zhi stands very tall and straight with both hands behind his back and looks down at him coldly. Thin soldiers eat from nearly empty bowls at the tent door.

### Liu Bei stops Zhang Fei
`public/assets/yellow-turbans/dz-5.png` · next · fills 2 scenes in a row

Section 7. Captions over it: Zhang Fei grabs a blade and heads for Dong Zhuo’s tent, shouting: “We bled to save this wretch and he treats us like dirt!” / Liu Bei stops him. Zhang Fei threatens to leave alone. Liu Bei answers: “We three live and die together. How could we part?”

> Night in an army camp. Zhang Fei, roaring, a bare blade in his fist, strains toward a large lit tent. Liu Bei holds his arm with both hands, his face calm and firm. Guan Yu blocks the way in front of them. On the lit tent wall, the huge shadow of Dong Zhuo at dinner.

### The inspector insults Liu Bei
`public/assets/yellow-turbans/in-2.png` · next · fills 2 scenes in a row

Section 11. Captions over it: An inspector comes to dismiss men promoted in the war. “You lie about your royal blood and you fake your victories!” he tells Liu Bei. / The inspector wants a bribe. Liu Bei never robbed his people, so he cannot pay. Old men come to plead for him and are beaten away.

> A county office. A plump, richly dressed inspector sits on a raised platform and jabs a finger down at Liu Bei, who stands below in simple official robes, head bowed, jaw tight. Guan Yu and Zhang Fei watch from the doorway. Zhang Fei is about to burst.

### Old men weep at the gate
`public/assets/yellow-turbans/in-4.png` · later

Section 11. Caption over it: Zhang Fei has been drinking. He hears why they weep, storms in and roars: “Thief who preys on the people! Do you know me?”

> Outside the closed gate of a county office. Fifty or sixty old villagers kneel and weep, some with torn sleeves after being driven off with sticks. Zhang Fei, flushed with wine, has just jumped down from his horse and bends to hear one of them. His face is turning from surprise to fury. No blood.

### Two empresses quarrel
`public/assets/yellow-turbans/su-5.png` · later

Section 12. Caption over it: Liu Xie’s grandmother wants power too. “Your family are butchers and wine-sellers!” she tells He Jin’s sister, Empress He.

> A palace banquet lit by many lamps. An old empress dowager in dark brocade rises and points across the low table. The younger Empress He, in splendid red, half rises too, wine cup overturned. Between them sits a frightened boy of nine in imperial yellow. Ladies in waiting shrink back.

### Chen Lin begs He Jin to stop
`public/assets/yellow-turbans/su-7.png` · next · fills 2 scenes in a row

Section 12. Captions over it: Yuan Shao tells He Jin to kill every eunuch. He Jin’s sister forbids it. Then call in armies, says Yuan Shao, and frighten her. / His secretary Chen Lin begs He Jin to stop: “You are holding the weapon by the blade and handing someone else the hilt.” He Jin laughs.

> A general’s hall by lamplight. The secretary Chen Lin, thin and earnest, kneels and grips He Jin’s sleeve, pleading. He Jin throws back his head and laughs. Yuan Shao stands behind with folded arms, satisfied. On the table, a freshly rolled dispatch and a rider’s pouch, ready to go.

## Dong Zhuo, chapter 2

The four scenes with the seven-star blade have their own brief: [illustrations-cao-cao-assassination.md](illustrations-cao-cao-assassination.md).

### Cao Cao warns He Jin
`public/assets/dong-zhuo/hj-1.png` · next

Section 1. Caption over it: General He Jin wants the palace eunuchs dead. Cao Cao tells him, “One jailer is enough. Why call in armies from outside?”

> A general’s hall at night. He Jin sits on a raised couch among his officers and waves a hand, dismissing the advice. In front of him Cao Cao, the youngest and lowest in rank, holds up a single finger with a half smile, as if the answer were simple. Yuan Shao frowns at him.

### Ding Yuan defies Dong Zhuo
`public/assets/dong-zhuo/lb-1.png` · next

Section 3. Caption over it: Dong Zhuo wants to depose the emperor. General Ding Yuan shouts no. “Obey me and live! Cross me and die!” roars Dong Zhuo.

> A banquet in a garden hall. Ding Yuan, a stern general of fifty with a gray beard, has pushed over his low table and stands shouting. Across from him Dong Zhuo half draws his sword. Behind Ding Yuan stands Lu Bu, halberd in hand, his glare fixed on Dong Zhuo. The other ministers sit frozen.

### Lu Bu comes for his father
`public/assets/dong-zhuo/lb-4.png` · first

Section 3. Caption over it: That night, bought by Dong Zhuo, Lu Bu enters Ding Yuan’s tent with a blade. He snarls: “Why should a man like me be your son?” He takes Ding Yuan’s head.

> Night in a tent, one candle. Ding Yuan, in a plain robe, looks up from the bamboo strips he is reading. In the doorway stands Lu Bu with a bare sword, his face half in shadow, his tall plumes brushing the tent cloth. The old man’s look is trusting, only just turning to fear. The moment before the blow. No blood.

### Dong Zhuo changes the emperor
`public/assets/dong-zhuo/ys-4.png` · next

Section 4. Caption over it: Dong Zhuo strips Liu Bian of the imperial seal and seats Liu Xie on the throne. The boy who gave him orders must now obey.

> A vast throne hall in cold morning light. On the left, Liu Bian, fourteen, is led down the steps in tears, his hat and seal cord taken away. On the throne sits Liu Xie, nine, very small and very straight. Between them Dong Zhuo, huge, one hand on his sword. Rows of ministers look at the floor.

### Chen Gong frees Cao Cao
`public/assets/dong-zhuo/lu-2.png` · first

Section 6. Caption over it: Chen Gong asks why he ran. Cao Cao answers: “How can a sparrow know the ambitions of a swan?” Moved, Chen Gong frees him and flees with him.

> A bare cell at night, one lantern on the floor. Chen Gong has taken off his magistrate’s hat and unties the rope around Cao Cao’s wrists. Cao Cao, in torn traveling clothes, looks up at him with proud, bright eyes. The door stands open on a dark yard with two saddled horses.

### Cao Cao hears knives
`public/assets/dong-zhuo/lu-4.png` · next

Section 6. Caption over it: Cao Cao hears a voice: “Bind and kill. What do you say?” Sure they mean to murder him, he strikes first and kills all eight.

> Night in a farmhouse. Cao Cao presses himself against a wooden lattice screen, listening, his sword half drawn, eyes wide with suspicion. Lamplight from the other side throws the shadows of several people sharpening long knives. Behind him Chen Gong holds his breath. No fighting yet.

### “Better I wrong the world”
`public/assets/dong-zhuo/lu-7.png` · first

Section 6. Caption over it: Chen Gong is horrified: this one was no mistake. Cao Cao replies, “Better I wrong the world than let the world wrong me.”

> A country road at dusk under a bare tree. Cao Cao sits on his horse, sword lowered, face cold and certain. Chen Gong, on a second horse, stares at him in horror. Behind them a donkey stands alone with two wine jars on its saddle, and one jar has rolled onto the road. No body, no blood.

### Liu Bian says farewell
`public/assets/dong-zhuo/ld-3.png` · first

Section 7. Caption over it: Dong Zhuo answers with murder. He sends his adviser Li Ru to poison Liu Bian, the boy emperor he deposed. Liu Bian sings farewell to his mother. Li Ru makes him drink.

> An upper room in a cold palace tower. Liu Bian, fourteen, in plain white robes, holds his weeping mother’s hands and sings to her. A young consort kneels beside them. By the door stands Li Ru, a lean adviser in gray and black, patient, with one cup on a lacquer tray. Gray winter light from a high window.

### Cao Cao pours the wine
`public/assets/dong-zhuo/ww-2.png` · first · fills 2 scenes in a row

Section 9. Captions over it: Guan Yu, a common archer, offers to fight. Yuan Shu orders him thrown out. Guan Yu replies, “If I fail, take my head.” / Cao Cao sees something in the archer and pours him a cup of hot wine. “Leave it poured,” says Guan Yu. “I will be right back.”

> The lords’ great tent. Cao Cao holds out a steaming cup of wine in both hands to Guan Yu, who stands very tall in an archer’s plain clothes and raises one open palm: leave it, I will be right back. His other hand is on his crescent blade. Behind them Yuan Shu, in rich yellow, sneers. Yuan Shao leans forward on the high seat.

### Dong Zhuo dismisses the people
`public/assets/dong-zhuo/bl-2.png` · later

Section 11. Caption over it: A minister pleads for the people. Dong Zhuo snaps: “I plan for the realm. Why should I care about little people?” He beheads two who object.

> A palace hall. An old minister, his official hat laid on the floor beside him, kneels and stretches out both hands, pleading. Dong Zhuo, huge, has already turned away with a flick of his sleeve. Two guards step toward the old man. Through the tall doors behind, the crowded roofs of Luoyang.

### Cao Hong gives up his horse
`public/assets/dong-zhuo/ch-3.png` · next

Section 12. Caption over it: Cao Cao’s cousin Cao Hong cuts the soldiers down and gives him his own horse. He says: “The world can do without me. It cannot do without you.”

> Night on a bare hillside. Cao Cao, an arrow in his shoulder, sits on the ground beside his fallen horse. Cao Hong has dismounted and pushes the reins of his own horse into Cao Cao’s hand. Behind the ridge, a line of torches is coming closer. No blood.

### Sun Jian swears a false oath
`public/assets/dong-zhuo/js-3.png` · next

Section 14. Caption over it: Yuan Shao has found out. Sun Jian swears to Heaven: “If I took it and hid it, let me die by blade and arrow!”

> An open pavilion in a ruined city. Sun Jian, red headcloth, points one hand to the sky and swears. His other arm presses a small square bundle hidden inside his robe. Yuan Shao, seated across from him, does not believe a word. Officers on both sides grip their swords.

### Wang Yun kneels to Diaochan
`public/assets/dong-zhuo/dc-2.png` · first · fills 2 scenes in a row

Section 15. Captions over it: Wang Yun weeps in his garden. Diaochan, the singer he raised, offers her life. He says: “Who knew the fate of Han lay in your hands!” / Dong Zhuo and Lu Bu will both want her. She must make them enemies. Diaochan swears: “If I fail, let ten thousand blades take me.”

> A garden at night under a bright full moon, white flowers and a low railing. Wang Yun, old and in tears, has gone down on his knees before Diaochan. She is startled, reaches out to raise him, and her face is already resolved. A small incense burner smokes beside her.

### Wang Yun promises her twice
`public/assets/dong-zhuo/dc-4.png` · next

Section 15. Caption over it: Wang Yun promises Diaochan to Lu Bu, then hands her to Dong Zhuo. He lets Lu Bu believe Dong Zhuo took his bride.

> A banquet by candlelight behind a sheer hanging curtain. Diaochan, in modest layered robes, pours wine for Dong Zhuo, who leans forward, delighted. She looks back over her shoulder at Wang Yun, who stands beside a painted screen, his smile polite and his eyes sharp. On a stand near the wall lies a pheasant plume, a sign of Lu Bu.

### Dong Zhuo throws the halberd
`public/assets/dong-zhuo/dc-6.png` · first

Section 15. Caption over it: Dong Zhuo catches them. He snatches up Lu Bu’s own halberd, charges and hurls it. Lu Bu knocks it aside and runs.

> A garden by day. Dong Zhuo, purple robes flying, has just hurled a long halberd. It hangs in the air at the center of the picture. Lu Bu, running over a small bridge, twists around with one arm up to knock it aside. In the pavilion behind, Diaochan covers her mouth with her sleeve. Lotus leaves, scattered petals.

### Wang Yun turns Lu Bu
`public/assets/dong-zhuo/kd-2.png` · next · fills 2 scenes in a row

Section 16. Captions over it: Wang Yun calls the theft of his bride a shame on them both. “How can a real man live forever under another’s thumb?” cries Lu Bu. / Lu Bu will not kill his father. Wang Yun asks: “Your name is Lu. His is Dong. When he threw that halberd, was he your father?”

> A small private room at night, shutters closed. Wang Yun leans close over a single lamp and speaks quietly. Lu Bu sits across from him with his fist clenched on the low table, torn between anger and shame. A knife lies between them, for the oath they are about to swear.

### Children sing of his death
`public/assets/dong-zhuo/kd-5.png` · next

Section 16. Caption over it: Outside Chang’an, children sing in the night: “Grass of a thousand li, how green! Ten suns rise, and it cannot live.”

> Night outside the walls of Chang’an. A ring of poor children sings in the moonlight. On the road beside them stands a grand curtained carriage with guards. Dong Zhuo has lifted the curtain and listens, uneasy, his heavy face half lit. Mist on the fields. Eerie and quiet.

### Wang Yun will not run
`public/assets/dong-zhuo/wy-5.png` · first · fills 2 scenes in a row

Section 17. Captions over it: Lu Bu could escape alone. He stops at the palace gate and calls to Wang Yun: “There’s no time! Get on a horse and ride out with me!” / Wang Yun will not leave the young emperor. He says: “If I cannot save the realm, I will die for it. I will not run to save my skin.”

> A palace gate as the city falls, smoke and red light behind. Lu Bu on Red Hare leans down from the saddle with one hand stretched out: come with me. Wang Yun stands on the steps in his crimson robe, very still, one palm raised in refusal. In the dark gateway behind him, small, the boy emperor.

### Zhao Jian buries Wang Yun
`public/assets/dong-zhuo/wy-11.png` · later

Section 17. Caption over it: Li Jue kills his family too and leaves his body in the market. No one dares touch it. Zhao Jian, once his officer, gives up his post to bury him.

> An empty market at gray dawn. Zhao Jian, in plain mourning clothes, his official hat and seal cord laid on the ground, kneels beside a long shape fully covered with a white cloth. A handcart waits. Far off, frightened people watch from behind half-closed shutters. No blood.

## Cao Cao’s Revenge, chapter 3

### Cao Cao learns that his father is dead
`public/assets/cao-cao-revenge/fa-5.png` · first

Section 3. Caption over it: Cao Cao falls to the ground, weeping. He swears: “Tao Qian let his soldiers kill my father! We cannot live under one sky!”

> A hall by day. Cao Cao has collapsed to the floor on one arm, mouth open in a cry, his other hand clawing at the mat. Officers rush in to hold him. A messenger, soaked and muddy, kneels with his head down. A bowl lies broken. Beyond the door, rain.

### Chen Gong pleads for the people
`public/assets/cao-cao-revenge/xz-2.png` · first · fills 2 scenes in a row

Section 4. Captions over it: Tao Qian is innocent, says Chen Gong. “What have the people here ever done to you?” he asks. “Killing them will bring you no good.” / Cao Cao snaps: “You walked out on me. How dare you show your face again?” He will cut out Tao Qian’s heart, he says.

> A war tent hung with white cloth. Cao Cao, in white mourning clothes over armor, sits rigid, one hand on his sword, eyes red and hard. Chen Gong stands before him with both hands open, pleading, and points through the tent door to a peaceful village. They once saved and betrayed each other, and both remember it.

### Taishi Ci offers to ride
`public/assets/cao-cao-revenge/bh-3.png` · later

Section 5. Caption over it: Someone must get out and fetch Liu Bei. “My mother sent me,” says Taishi Ci. “If I cannot break this siege, I cannot face her.”

> A hall in a besieged city, lamplight. Taishi Ci, young, tall, long-armed, with a fine beard and two bows on his back, kneels on one knee before Kong Rong and points to the door. Kong Rong, a gentle scholar in his forties, rises from his seat in hope and fear. A wine table stands forgotten.

### Cao Cao reads Liu Bei’s letter
`public/assets/cao-cao-revenge/lx-8.png` · later

Section 6. Caption over it: Liu Bei writes to Cao Cao: save the country first, and settle your own quarrel later. “Who is Liu Bei, to lecture me in a letter?” roars Cao Cao.

> Cao Cao’s tent at night. Cao Cao has leapt up, furious, a letter crushed in his fist. The messenger kneels and cowers. The young adviser Guo Jia, relaxed, watches from the side with a small thoughtful smile. No readable writing on the letter.

### Chen Gong tempts Zhang Miao
`public/assets/cao-cao-revenge/lb-1.png` · next

Section 7. Caption over it: Cao Cao is far away. Chen Gong asks Zhang Miao: “You have land and men, and you take orders from another. Is that not shameful?”

> A quiet study at night. Chen Gong leans in and speaks low, one finger on a map of rivers and hills. Zhang Miao, a kindly man in his forties, stares at the map, troubled, his hand closed around a jade pendant that was once a friend’s gift. Rain on the window lattice. No readable writing.

### Cao Cao hears he has lost his home
`public/assets/cao-cao-revenge/lb-9.png` · next

Section 7. Caption over it: A rider reaches Cao Cao outside Tan: Lu Bu has taken Yan! Cao Cao turns pale and cries: “If Yan is lost, I have no home to go back to!”

> A siege camp at dusk, a walled town behind. A dust-covered rider has dropped to his knees beside his exhausted horse, one arm pointing back the way he came. Cao Cao, in white mourning clothes over armor, stands frozen and pale, the anger gone from his face. White flags hang limp.

### Tao Qian seats Liu Bei in the place of honor
`public/assets/cao-cao-revenge/of-1.png` · next · fills 2 scenes in a row

Section 8. Captions over it: Cao Cao is gone, and Tao Qian seats Liu Bei in the place of honor. My sons cannot govern, he says. Please, take Xu Province. / I came to do what is right, says Liu Bei. If I take his land, the world will call me a thief. Give it to Yuan Shu, from the great Yuan family.

> A banquet hall by day. White-bearded Tao Qian leads Liu Bei by the arm to the empty high seat. Liu Bei holds back and shakes his head, polite and firm. Tao Qian’s two idle grown sons sit to one side. Guests look on, cups in hand.

### Zhang Fei loses patience
`public/assets/cao-cao-revenge/of-3.png` · later · fills 2 scenes in a row

Section 8. Captions over it: Kong Rong scoffs: “Yuan Shu is dry bones in a tomb! If you refuse what Heaven gives you, you will be sorry.” / Zhang Fei cannot stand it: “We are not robbing him. He is offering it! Why keep saying no?” Liu Bei still says no.

> The same banquet, later and livelier. Zhang Fei stands, arms thrown wide in disbelief. Liu Bei sits with folded hands and lowered eyes, still refusing. Kong Rong, wine cup raised, scoffs. Guan Yu strokes his long beard and says nothing.

### Cao Cao laughs at his burns
`public/assets/cao-cao-revenge/pb-10.png` · first

Section 10. Caption over it: At dawn he is back in camp, burned and black with smoke. His generals kneel. Cao Cao laughs: “That oaf fooled me. I will pay him back!”

> Dawn in camp, smoke from a distant city behind. Cao Cao, face black with soot, beard singed, one arm bandaged, throws back his head and laughs. His generals kneel before him in shock and relief. Dian Wei, burned and exhausted, leans on his halberds and grins.

### Cheng Yu asks a hard question
`public/assets/cao-cao-revenge/pd-4.png` · next · fills 2 scenes in a row

Section 11. Captions over it: Yuan Shao offers to help, if Cao Cao sends his family to live in Ye. They would be hostages. With no food left, Cao Cao is ready to agree. / Cheng Yu asks him: “Do you think you could serve under him?” You still have three towns and ten thousand men, he says. Cao Cao refuses the offer.

> A bare tent, an empty rice pot, thin light. Cao Cao sits slumped over a letter on a low table, worn out. Cheng Yu, a man of over fifty, very tall, with a splendid beard, stands across from him and asks one hard question. Cao Cao is just lifting his eyes, stung awake. No readable writing.

### The people beg Liu Bei to stay
`public/assets/cao-cao-revenge/tq-3.png` · next

Section 12. Caption over it: Next day the people of Xu crowd around his door and weep: “If Liu Bei will not lead us, none of us can live in peace!”

> Morning at the gate of a modest house. A crowd of townspeople, old men, mothers with children, farmers, kneels and weeps. Liu Bei, in white mourning clothes, bends to raise an old man, overwhelmed. Guan Yu and Zhang Fei stand moved in the doorway behind him.

### Xun Yu cools Cao Cao’s anger
`public/assets/cao-cao-revenge/tq-5.png` · later · fills 2 scenes in a row

Section 12. Captions over it: Cao Cao curses Liu Bei: “You did not spend half an arrow, and you got Xu!” He orders his army to march on him at once. / Xun Yu warns him: “You would trade the great for the small, and safety for danger.” First, he says, take your own home back from Lu Bu.

> A war tent. Cao Cao, furious, already has his helmet under one arm and points to the door. Xun Yu, elegant and calm, in his early thirties, stands in his way and rests one hand on a map of rivers and hills. Officers wait, half armed. No readable writing.

### Cao Cao unties Xu Chu
`public/assets/cao-cao-revenge/xc-6.png` · next

Section 13. Caption over it: The soldiers bring him in, tied up. Cao Cao sends them away, unties him with his own hands, gives him clothes and asks his name.

> Cao Cao’s tent. Xu Chu, a giant covered in mud, sits bound with ropes and looks down in amazement. Cao Cao, half his size, kneels beside him and unties the knots with his own hands. A fresh robe lies ready. Dian Wei stands behind with crossed arms and a grudging smile.

### Zhang Fei roars at Lu Bu
`public/assets/cao-cao-revenge/wl-5.png` · next

Section 15. Caption over it: Next day Lu Bu calls Liu Bei little brother. Zhang Fei roars: “My brother is of royal blood! Who are you to call him little brother?”

> A small banquet at night. Zhang Fei has jumped up, eyes bulging, sword half out, roaring across the table. Lu Bu, startled, a wine cup still in his hand, leans back, his smile gone. Liu Bei throws himself between them with one hand on Zhang Fei’s chest. Guan Yu is already on his feet.

## Guandu, chapter 5

### Yuan Shao weighs a bold proposal
`public/assets/guandu/guandu-court-2.png` · next · fills 2 scenes in a row

Captions over it: At Ye, north of the Yellow River, Yuan Shao hears a bold proposal. “Bring the emperor here.” / But the emperor outranks Yuan Shao. If he came to Ye, who would really be in charge?

> Yuan Shao’s grand hall at Ye. Yuan Shao sits on a high seat in golden robes, chin on his hand, unable to decide. One adviser, Ju Shou, points eagerly at a map on the floor. Another shakes his head and raises a warning hand. Between them the empty place beside Yuan Shao’s own seat. No readable writing.

### Yuan Shao wants one great blow
`public/assets/guandu/guandu-north-3.png` · next · fills 2 scenes in a row

Captions over it: Yuan Shao’s adviser Tian Feng urges patience. Keep raiding across the river, and wear Cao Cao down. / Yuan Shao wants one great blow instead. He picks 100,000 men to attack Xu.

> A high terrace at Ye. Tian Feng, old, stubborn, gray-bearded, leans on a staff and pleads. Yuan Shao, in golden armor, does not look at him. He gazes past him with pride at an endless army drawn up on the plain below. Blank yellow banners.

### Guan Yu tells Zhang Liao he will leave
`public/assets/guandu/guandu-return-2.png` · next

Caption over it: “I will repay Cao Cao, then go back to Liu Bei,” Guan Yu once told Zhang Liao. Now the debt is paid.

> Night in a camp, a small fire. Guan Yu and Zhang Liao sit side by side as friends over two cups of wine. Guan Yu looks far off into the dark, one hand on an old worn green robe folded in his lap, a gift from Liu Bei. Zhang Liao watches him and understands, sad.

### Guan Yu comes back to Liu Bei
`public/assets/guandu/guandu-return-5.png` · first

Caption over it: Guan Yu keeps his promise. In Yuan Shao’s camp, he is back at Liu Bei’s side.

> Evening light at the edge of an army camp. Guan Yu has just let go of his horse’s reins. He and Liu Bei grip each other’s arms, both in tears, both beginning to smile. The crescent blade leans on a cart. Soldiers in yellow turn to look.

### Xun Yu tells Cao Cao to hold on
`public/assets/guandu/guandu-m3-5.png` · next

Caption over it: Cao Cao is ready to retreat. From Xu, his adviser Xun Yu writes back. “Hold on. Whoever withdraws first loses.”

> Night in the camp at Guandu. Cao Cao, thin and exhausted, bends over a letter close to a single lamp. New resolve is dawning on his face. Beside him an almost empty grain measure and a cold bowl. At the tent door tired soldiers sleep sitting up. No readable writing.

### Ju Shou refuses to serve Cao Cao
`public/assets/guandu/guandu-m5-2.png` · later

Caption over it: Ju Shou misses the crossing and is captured. He tries to escape back to the Yuan family, and Cao Cao has him killed.

> Cao Cao’s tent after the battle. Ju Shou, gray-bearded, robe torn, stands with his head high and looks away to the north. Cao Cao has cut the rope from one of his wrists and offers him a seat, admiring him and already sorry. Captured yellow banners lie in a heap.

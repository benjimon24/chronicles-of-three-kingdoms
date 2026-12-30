# Paint the iconic scenes

**Status:** open. It needs an agent or person who can generate images.

A full-screen picture replaces the map while one of these scenes plays. They are the few moments that fans of the novel know by name and that no section picture already shows. There are thirteen: ten here, and three in [illustrations-cao-cao-assassination.md](illustrations-cao-cao-assassination.md), which covers Cao Cao’s attempt on Dong Zhuo.

**Which scenes get one:** a scene needs a picture only when it is an iconic moment of the story. A scene where people just talk stays on the map. Each moment gets one picture, so when the section's picture already shows it, use that one.

Read [illustrations.md](illustrations.md) first. Its size, composition and style rules, opening prompt and table of people apply here too.

## Add a picture

1. Paint it from the prompt below and save it at the path given.
2. In `src/data/paintings.ts`, find its entry under `scenePaintings` and change `ready:false` to `ready:true`. If you changed what the picture shows, change its `alt` text to match.
3. Run `npx tsx --test src/data/paintings.test.ts`.
4. Play the scene. The caption covers the bottom of the picture, so check that no face or hand is behind it, on a wide screen and at phone width.

You can stop at any point.

## People who are not in the main table

Keep each of them the same in every picture, including the section pictures.

| Person | Looks |
|---|---|
| Ding Yuan | About fifty, stern, gray beard, general's robes in brown |
| Liu Bian | Fourteen, slight, frightened, imperial yellow or plain white |
| Li Ru | About forty, lean, thin beard, gray and black robe |
| Yuan Shu | In his thirties, handsome, haughty, rich yellow robe |
| Tao Qian | Past sixty, thin, white beard, brown official's robe |
| Xu Chu | A giant, broader and heavier, plain round face, sword |

Zhang Liao, Xun Yu and Guo Jia are on the portrait sheet.

## Dong Zhuo, chapter 2

### Lu Bu comes for his father
`public/assets/dong-zhuo/lb-4.png`

Section 3. Caption over it: That night, bought by Dong Zhuo, Lu Bu enters Ding Yuan’s tent with a blade. He snarls: “Why should a man like me be your son?” He takes Ding Yuan’s head.

> Night in a tent, one candle. Ding Yuan, in a plain robe, looks up from the bamboo strips he is reading. In the doorway stands Lu Bu with a bare sword, his face half in shadow, his tall plumes brushing the tent cloth. The old man’s look is trusting, only just turning to fear. The moment before the blow. No blood.

### Chen Gong frees Cao Cao
`public/assets/dong-zhuo/lu-2.png`

Section 6. Caption over it: Chen Gong asks why he ran. Cao Cao answers: “How can a sparrow know the ambitions of a swan?” Moved, Chen Gong frees him and flees with him.

> A bare cell at night, one lantern on the floor. Chen Gong has taken off his magistrate’s hat and unties the rope around Cao Cao’s wrists. Cao Cao, in torn traveling clothes, looks up at him with proud, bright eyes. The door stands open on a dark yard with two saddled horses.

### “Better I wrong the world”
`public/assets/dong-zhuo/lu-7.png`

Section 6. Caption over it: Chen Gong is horrified: this one was no mistake. Cao Cao replies, “Better I wrong the world than let the world wrong me.”

> A country road at dusk under a bare tree. Cao Cao sits on his horse, sword lowered, face cold and certain. Chen Gong, on a second horse, stares at him in horror. Behind them a donkey stands alone with two wine jars on its saddle, and one jar has rolled onto the road. No body, no blood.

### Liu Bian says farewell
`public/assets/dong-zhuo/ld-3.png`

Section 7. Caption over it: Dong Zhuo answers with murder. He sends his adviser Li Ru to poison Liu Bian, the boy emperor he deposed. Liu Bian sings farewell to his mother. Li Ru makes him drink.

> An upper room in a cold palace tower. Liu Bian, fourteen, in plain white robes, holds his weeping mother’s hands and sings to her. A young consort kneels beside them. By the door stands Li Ru, a lean adviser in gray and black, patient, with one cup on a lacquer tray. Gray winter light from a high window.

### Cao Cao pours the wine
`public/assets/dong-zhuo/ww-3.png`

Section 9. Caption over it: Cao Cao sees something in the archer and pours him a cup of hot wine. “Leave it poured,” says Guan Yu. “I will be right back.”

> The lords’ great tent. Cao Cao holds out a steaming cup of wine in both hands to Guan Yu, who stands very tall in an archer’s plain clothes and raises one open palm: leave it, I will be right back. His other hand is on his crescent blade. Behind them Yuan Shu, in rich yellow, sneers. Yuan Shao leans forward on the high seat.

### Wang Yun kneels to Diaochan
`public/assets/dong-zhuo/dc-2.png` · fills 2 scenes in a row

Section 15. Captions over it: Wang Yun weeps in his garden. Diaochan, the singer he raised, offers her life. He says: “Who knew the fate of Han lay in your hands!” / Dong Zhuo and Lu Bu will both want her. She must make them enemies. Diaochan swears: “If I fail, let ten thousand blades take me.”

> A garden at night under a bright full moon, white flowers and a low railing. Wang Yun, old and in tears, has gone down on his knees before Diaochan. She is startled, reaches out to raise him, and her face is already resolved. A small incense burner smokes beside her.

### Dong Zhuo throws the halberd
`public/assets/dong-zhuo/dc-6.png`

Section 15. Caption over it: Dong Zhuo catches them. He snatches up Lu Bu’s own halberd, charges and hurls it. Lu Bu knocks it aside and runs.

> A garden by day. Dong Zhuo, purple robes flying, has just hurled a long halberd. It hangs in the air at the center of the picture. Lu Bu, running over a small bridge, twists around with one arm up to knock it aside. In the pavilion behind, Diaochan covers her mouth with her sleeve. Lotus leaves, scattered petals.

## Guandu, chapter 6

Guan Yu is about forty here. His horse is Red Hare, a huge horse as red as glowing coals. Zhang Fei is in his mid-thirties, and Liu Bei is about forty.

### Guan Yu lifts the robe on his blade
`public/assets/guandu/guandu-br-3.png`

Section 10. Caption over it: Then take this robe, says Cao Cao. Guan Yu fears a trick and stays on his horse. He reaches down, lifts the robe on the tip of his blade and throws it over his shoulders. “Thank you for the robe. We will meet again,” says Guan Yu.

> A stone and timber bridge on a road lined with willows, soft morning light. Guan Yu, high on Red Hare in the middle of the bridge, reaches down with his long crescent blade and lifts a folded brocade robe on its tip from the hands of an officer on foot. Cao Cao, now in his mid-forties, sits on his horse at the near end of the bridge with a few unarmed officers and watches with sad admiration. Giant Xu Chu scowls beside him. Behind Guan Yu, far down the road, a small covered carriage rolls away.

### Zhang Fei calls Guan Yu a traitor
`public/assets/guandu/guandu-gc-5.png`

Section 12. Caption over it: Have you forgotten our oath in the peach garden? asks Guan Yu. “You deserted our brother, went over to Cao Cao and took his titles!” shouts Zhang Fei. Liu Bei’s wives call out from the carriage. He will not listen.

> Dry ground outside the gate of a small old walled town. Zhang Fei on a black horse, eyes round with fury, levels his long serpent spear at Guan Yu’s chest. Guan Yu on Red Hare leans away with both hands empty and open, hurt and pleading. Behind him two women in plain dress lean out of a covered carriage and call to Zhang Fei. A dark bandit chief on foot holds Guan Yu’s crescent blade.

### Guan Yu finds Liu Bei
`public/assets/guandu/guandu-re-3.png`

Section 13. Caption over it: Guan Yu is waiting at a farm just outside the lines. He runs to the gate. The two brothers take each other’s hands and cannot stop crying. They lost each other in a single night, and Guan Yu has come a thousand miles to be here.

> Evening light at the wooden gate of a farm, with an army’s campfires far off on the plain. Guan Yu and Liu Bei hold each other’s hands, faces wet with tears, both beginning to smile. Guan Yu’s green robe is dusty from the road. His crescent blade leans on the fence, and Red Hare grazes behind him. An old farmer watches from the doorway.

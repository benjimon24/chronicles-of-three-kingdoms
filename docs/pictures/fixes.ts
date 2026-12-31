// Pictures that are in the app and need another try. `build.ts` turns this into fixes.md, a list ChatGPT can work through.
// When a new version is approved and saved, delete its entry here and run: npx tsx docs/pictures/build.ts
export interface Fix {
  /** What is wrong with the picture as it is now. */
  wrong:string[];
  /** For a small mistake: change only this and keep the rest. Without it, the picture is painted again from its prompt. */
  edit?:string;
  /** The alt text for the new version, when it shows something else than the old one. */
  alt?:string;
}
const wide='The picture was a 3:1 strip, so the app had to cut off its sides';

export const fixes:Record<string,Fix>={
  // Wrong shape: the old strips, twice as wide as the screen
  'yt-ri':{wrong:[wide]},
  'yt-pg':{wrong:[wide,'Zhang Fei was almost as wide as he was tall','Guan Yu wore armor, and all three were cut off by the altar and the ground']},
  'dz-kn':{wrong:[wide,'Dong Zhuo sat in an armchair','The room did not match the two other pictures of this scene']},
  'dz-ww':{wrong:[wide,'The crescent blade was as long as Guan Yu himself and had a second dragon’s head at the bottom end','Guan Yu’s beard hung to his knees','Cao Cao lounged in an armchair and the other lords were missing']},
  'dz-hl':{wrong:[wide,'Lu Bu’s horse was twice as big as the other three']},
  'dz-bl':{wrong:[wide]},
  'dz-dc':{wrong:[wide,'It was night, and both of them were sitting on the floor']},
  'dz-kd':{wrong:[wide,'It was night, and Dong Zhuo’s legs were too short for his body']},
  'cc-mh':{wrong:[wide,'Dian Wei was twice the size of the men around him','His halberds looked like axes']},
  'cc-bh':{wrong:[wide,'The horse was stretched to twice its natural length','The bow was as tall as a man, and the rebels had no legs']},
  'cc-pw':{wrong:[wide,'The small halberds looked like axes']},
  'cc-pb':{wrong:[wide,'The halberd was longer than the horse, and Cao Cao hid behind his sleeve instead of his hand']},
  'guandu-m1':{wrong:[wide,'It showed ferries on a river, and not the siege'],alt:'Yan Liang sits on his horse and points at the small walled town of Baima, which his army surrounds.'},
  'guandu-m2':{wrong:[wide,'The two men fought in a river. The battle was on a dry plain'],alt:'Guan Yu charges alone on Red Hare at Yan Liang while the enemy ranks split before him.'},
  'guandu-m2b-yanjin':{wrong:[wide,'All the people were tiny, so nobody could be recognized'],alt:'Cao Cao and Guan Yu wait behind a slope while enemy riders loot the carts on the road below.'},
  'guandu-return':{wrong:[wide,'The table with the gifts was as large as the man'],alt:'Guan Yu hangs his gold seal from a roof beam beside the sealed gifts, and a carriage waits outside.'},
  'guandu-m3':{wrong:[wide,'The stone thrower had a box of weights, a machine from a thousand years later','The towers stood before a city, not a camp'],alt:'Soldiers haul on the ropes of a stone thrower, and a stone smashes a wooden archers’ tower.'},
  'guandu-m3b-xuyou':{wrong:[wide,'It did not show the famous moment, when Cao Cao runs out barefoot'],alt:'Cao Cao runs barefoot out of his tent at night to greet Xu You.'},
  'guandu-m4':{wrong:[wide],alt:'Cao Cao leads a silent line of soldiers with bundles of sticks through tall reeds at night.'},
  'guandu-m4b-defection':{wrong:[wide,'Both men were seen from behind, so nobody could tell who they were'],alt:'Zhang He and Gao Lan walk toward Cao Cao’s camp with their helmets off while their siege machines burn behind them.'},
  'guandu-m5':{wrong:[wide,'Cao Cao sat in an armchair','One of his arms was much longer than the other'],alt:'Cao Cao drops a bundle of letters into a fire while his officers look on, guilty and relieved.'},
  // Wrong proportions
  'dz-px':{wrong:['Dong Zhuo sat sideways, with both boots on the same side of the horse','His legs were as short as a child’s','The ponies were barely bigger than the boys']},
  'dz-ch':{wrong:['Cao Hong’s shoulders were as wide as two men','His forearms disappeared, and the legs he carries looked like two dark stones in the water']},
  'dz-ys':{wrong:['Dong Zhuo was only four and a half heads tall, as if he had been squashed','Yuan Shao wore a cloth hat and had a scabbard that joined onto nothing']},
  'dz-dc-6':{wrong:['Dong Zhuo was only four heads tall, with tiny feet and almost no legs']},
  'dz-kn-3':{wrong:['Dong Zhuo was a shapeless mound with no legs','The mirror and couch did not match the picture that follows']},
  'dz-kn-4':{wrong:['Dong Zhuo’s head was too large and his legs too short','The room had a different mirror, couch and window from the picture before it']},
  'dz-ld':{wrong:['Yuan Shao’s legs were much too short for his body','The lords in front were cut off at the chest, as if they stood in a ditch']},
  'yt-in':{wrong:['Zhang Fei was squat, with a huge chest and very short legs']},
  'et-ha':{wrong:['Lu Bu’s robe faded into a ragged edge on the ground, and he had no legs','His upper body was too wide']},
  'et-lm':{wrong:['Zhang Fei was as wide as he was tall and had no neck']},
  'lb-ey':{wrong:['Xiahou Dun was much too big for his horse','The horse had no back legs']},
  'lb-wg':{wrong:['Lu Bu, a very tall man, was drawn smaller than everyone else although he is nearest to us','Cao Cao and Liu Bei sat on a modern sofa']},
  'guandu-gc-5':{wrong:['Guan Yu and Zhang Fei were too big for their horses, which had short legs and small heads','Guan Yu sat on the horse’s back end, and the horses’ legs were spread like the legs of a table']},
  'sd-lz':{wrong:['Zhang Fei was squat, with very short legs, next to a slender Liu Bei']},
  // Small mistakes
  'cc-fa':{wrong:['The broken bowl is blue-and-white porcelain, which did not exist for another thousand years'],
    edit:'The broken bowl on the floor is white porcelain with a blue pattern. Make it a plain, unpainted, reddish-brown clay bowl, broken in the same way'},
  'rc-ar':{wrong:['Zhuge Liang’s headcloth looks like a snail shell'],
    edit:'Zhuge Liang’s headgear looks like a spiral shell. Replace it with the soft dark-gray silk headcloth on the card in image 2, folded into upright ridges'},
};

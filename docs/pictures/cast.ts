// Who is who in the pictures. Every prompt copies its words from here, so a person looks the same in all of them.
// After changing anything, run: npx tsx docs/pictures/build.ts
export interface Person {
  name:string;
  /** Face and build. These never change from picture to picture. */
  look:string;
  /** Usual clothes. A scene can replace them. */
  wear:string;
  /** The weapon that is theirs. It goes on their reference card. */
  weapon?:Weapon;
  /** An approved face to attach when painting the reference card. */
  face?:string;
  /** Has a reference card: everyone who appears more than once or has a famous weapon. */
  card?:true;
}
const refs='docs/pictures/references/',portraits='public/assets/portraits/';

export const weapons={
  crescentBlade:'Guan Yu’s Green Dragon Crescent Blade: ONE long straight wooden pole, a little taller than he is, with ONE large steel blade at the top end only. The blade is broad, single-edged and curved like a crescent moon, about a quarter of the whole length. The outer curve is the sharp edge. The back edge has one small pointed spur. A bronze dragon’s head joins blade to pole, with a short red tassel below it. The bottom end is a small plain metal cap. It is not an axe, a spear, a scythe or a double-ended weapon',
  serpentSpear:'Zhang Fei’s serpent spear: ONE very long straight black pole, twice his height, with ONE narrow steel blade at the front end only. The blade is as long as his forearm, sharp on both sides, and ripples left and right in four even waves like a moving snake, ending in two short diverging sharp tips like a forked tongue. A short red tassel hangs below the blade. The pole itself is perfectly straight. It is not a trident, has a shallow fork only at the tip, and has no snake’s head',
  skyHalberd:'Lu Bu’s halberd: ONE long straight red-lacquered pole, taller than he is. At the top end only, a straight steel spear point continues the line of the pole. Two symmetrical crescent blades flank this central spike, one on each side, joined by two short crossbars with open gaps. Silver concave cutting edges face outward. Grip the pole at the midpoint, leaving the butt clearly visible behind the hand',
  twinSwords:'Liu Bei’s twin swords: TWO identical straight, slim, double-edged swords, one in each hand, each as long as his arm, with small plain bronze guards',
  silverSpear:'Zhao Yun’s spear: ONE long straight pale wooden pole, about one and a half times his height, with ONE leaf-shaped steel point at the front end only and a short white horsehair tassel below it. No side blades',
  ironHalberds:'Dian Wei’s pair of heavy iron halberds: TWO identical one-handed weapons, each as tall as his chest. Each is a straight iron-bound shaft with a spear point at the top and ONE straight blade sticking out sideways at a right angle just below it. They are not axes, hammers or swords',
  featherFan:'Zhuge Liang’s fan: ONE hand fan of overlapping white crane feathers, spread in a rounded shape like a leaf, with a short handle. It does not fold',
  bow:'a Chinese recurve bow: short, with tips that curve forward, ONE string and ONE arrow',
} as const;
export type Weapon=keyof typeof weapons;

export const people={
  'cao-cao':{name:'Cao Cao',face:refs+'face-cao-cao.png',card:true,
    look:'rather short and lean, with a long, sharp-boned face, narrow piercing eyes, slanting black brows, a thin black mustache that turns up at the ends and a small pointed black chin beard. His cheeks are bare',
    wear:'a dark navy-blue silk robe with a fine bronze cloud pattern at the collar, and his hair in a topknot under a small dark-blue and gold cap held by a long gold pin'},
  'liu-bei':{name:'Liu Bei',face:refs+'face-liu-bei.png',card:true,weapon:'twinSwords',
    look:'medium height, with a smooth, fair, gentle oval face, calm eyes, noticeably long earlobes, a thin black mustache and a neat narrow chin beard as long as a thumb. His cheeks are bare',
    wear:'a leaf-green robe with a pale gold cloud pattern over a cream underrobe, and his hair in a topknot held by a small gold hairpiece with a pin'},
  'guan-yu':{name:'Guan Yu',face:refs+'face-guan-yu.png',card:true,weapon:'crescentBlade',
    look:'the tallest man present, broad and upright, with a deep date-red face, long narrow phoenix eyes, thick black brows and ONE very long, full, straight black beard that reaches the middle of his chest',
    wear:'a dark-green cloth headwrap whose ends hang behind him, and a dark-green robe with a gold pattern worn over bronze scale armor'},
  'zhang-fei':{name:'Zhang Fei',face:portraits+'zhang-fei.png',card:true,weapon:'serpentSpear',
    look:'tall and muscular with long limbs, natural shoulder width, a dark-tanned face, very round, wide-open eyes, heavy brows and a short, coarse black beard that bristles outward from his jaw and cheeks like a tiger’s whiskers. The beard is never long or combed',
    wear:'blackened iron scale armor with a plain black cloth headwrap and a dark-green scarf at the neck'},
  'zhao-yun':{name:'Zhao Yun',face:portraits+'zhao-yun.png',card:true,weapon:'silverSpear',
    look:'tall and broad-shouldered, with a wide, strong, handsome face, a full jaw, thick straight black brows and large clear eyes. He is completely clean-shaven',
    wear:'polished silver-white scale armor, a white cloak, and a plain silver helmet with a short white plume'},
  'zhuge-liang':{name:'Zhuge Liang',face:portraits+'zhuge-liang.png',card:true,weapon:'featherFan',
    look:'very tall and slender, twenty-seven years old, with a smooth, pale, fine-boned face, calm, bright eyes, a thin black mustache and a small, soft chin beard. No gray hair',
    wear:'a long, loose, ivory-white robe edged with a wide black band, over a pale blue-gray underrobe, and a soft dark-gray silk headcloth folded into upright ridges'},
  'lu-bu':{name:'Lu Bu',card:true,weapon:'skyHalberd',
    look:'very tall and athletic, about thirty, with a handsome, arrogant, sharp-jawed face, a cold stare and sharp rising brows. He is completely clean-shaven',
    wear:'a small three-pronged purple-gold crown around his topknot with TWO very long brown-striped pheasant plumes that curve up and back, and a crimson flowered brocade robe over dark-gold armor with a beast’s face on each shoulder'},
  'dong-zhuo':{name:'Dong Zhuo',card:true,
    look:'enormously fat and heavy, in his fifties, with hanging jowls, small cruel eyes, a flat nose and a coarse black beard streaked with gray',
    wear:'a deep-purple robe with a black fur collar, a wide gold belt, and a small gold cap'},
  'dian-wei':{name:'Dian Wei',card:true,weapon:'ironHalberds',
    look:'a tall, muscular adult, half a head taller than the soldiers around him, with a rough square face, small fierce eyes, wild black hair tied back and a thick, untrimmed black beard',
    wear:'plain dark-brown leather armor over rough gray cloth, arms bare to the elbow'},
  'diaochan':{name:'Diaochan',card:true,
    look:'an adult woman in her twenties, graceful, with an oval face, a calm brow and sorrowful, intelligent eyes. Her black hair is pinned high with one simple gold ornament',
    wear:'modest, high-collared, long-sleeved court robes in layers of pale rose and ivory'},
  'wang-yun':{name:'Wang Yun',card:true,
    look:'thin and stooped, in his fifties, with a lined, worried face and a long, thin gray beard',
    wear:'a dark-crimson official’s robe and a black gauze official’s hat'},
  'chen-gong':{name:'Chen Gong',card:true,
    look:'slim, in his thirties, with a narrow, honest face, a neat black mustache and a short, square-cut chin beard',
    wear:'a plain gray-blue robe and a flat black cloth cap'},
  'yuan-shao':{name:'Yuan Shao',face:refs+'face-yuan-shao.png',card:true,
    look:'tall and stately, about forty, with a proud, full face, a wide mustache and a long, thick, dark beard that reaches his upper chest',
    wear:'gilded scale armor, a golden-yellow cloak, and a gold helmet with a yellow plume'},
  'xu-chu':{name:'Xu Chu',card:true,
    look:'a tall, powerfully built adult of natural proportions, with a plain round face, a thick waist, heavy arms and only short black stubble on his jaw',
    wear:'rough undyed brown cloth with a simple iron breastplate'},
  'taishi-ci':{name:'Taishi Ci',card:true,
    look:'about thirty, tall, with very long arms, an open, honest face and a fine, narrow black beard as long as a hand',
    wear:'plain gray iron armor over a dark-teal robe, with a dark-teal headcloth'},
  'liu-bian':{name:'Liu Bian',card:true,look:'a slight, frightened boy of fourteen with a soft face and red-rimmed eyes. No beard',wear:'a muddied imperial-yellow robe'},
  'yuan-shu':{name:'Yuan Shu',look:'in his thirties, haughty, with narrow eyes, a thin mustache and no chin beard',wear:'a rich yellow silk robe and an ornate gold crown'},
  'ding-yuan':{name:'Ding Yuan',look:'in his fifties, stern and square-faced, with an iron-gray beard',wear:'a plain brown robe'},
  'li-ru':{name:'Li Ru',look:'about forty, lean, with hollow cheeks and a thin, straggling beard',wear:'a gray and black robe'},
  'li-su':{name:'Li Su',look:'in his thirties, smooth-faced and smiling, with a thin mustache',wear:'a plum-colored robe'},
  'liu-xie':{name:'Liu Xie',look:'a small boy of nine, upright and serious, with a round face. No beard',wear:'a torn, muddy ivory robe'},
  'sun-jian':{name:'Sun Jian',look:'about thirty-five, with a wide forehead, a broad, bold face and a short black beard',wear:'polished silver armor and a bright-red cloth headwrap'},
  'cheng-pu':{name:'Cheng Pu',look:'in his forties, weathered, with a graying mustache',wear:'plain iron armor'},
  'cao-hong':{name:'Cao Hong',face:refs+'face-cao-hong.png',look:'about thirty, sturdy, with a square face, a black mustache and a short chin beard',wear:'a plain white undershirt and trousers, with no armor or helmet'},
  'zhang-jue':{name:'Zhang Jue',look:'about fifty, gaunt, with burning eyes and long, loose gray hair and beard',wear:'a yellow robe and a yellow headscarf'},
  'inspector':{name:'the inspector',look:'a plump, soft-faced official of about forty with a small mustache',wear:'a rumpled black official’s robe, his hat knocked off'},
  'tao-qian':{name:'Tao Qian',look:'sixty-three, very thin and ill, with a kind face and a long white beard',wear:'a plain white sickroom robe'},
  'sun-ce':{name:'Sun Ce',look:'twenty years old, very handsome, bright-eyed and laughing. He is completely clean-shaven',wear:'silver armor over a torn red robe'},
  'ji-ling':{name:'Ji Ling',look:'about forty, heavy, with a thick drooping mustache',wear:'dark-yellow armor'},
  'xiahou-dun':{name:'Xiahou Dun',look:'about thirty-five, broad and fierce, with a short, thick black beard',wear:'dark-blue lacquered armor and an iron helmet with a blue plume'},
  'zhang-liao':{name:'Zhang Liao',face:refs+'face-zhang-liao.png',look:'about thirty, lean, with steady eyes, a neat mustache and a small pointed chin beard',wear:'silver-gray armor, a blue cloak and a silver helmet with a dark-blue plume'},
  'sun-quan':{name:'Sun Quan',look:'twenty-six, sturdy, with a square jaw, a wide mouth, striking blue-green eyes and a short, full, dark reddish-purple beard',wear:'a deep-red silk robe with gold trim and a small gold crown'},
  'lu-su':{name:'Lu Su',look:'about thirty-six, broad and good-natured, with a round, worried face and a short brown-black beard',wear:'a plain reddish-brown robe and a black cloth cap'},
  'huang-chengyan':{name:'the old man, Zhuge Liang’s father-in-law',look:'about sixty-five, rosy-cheeked and cheerful, with a white beard',wear:'a warm padded hood and a thick fox-fur coat'},
} satisfies Record<string,Person>;
export type PersonId=keyof typeof people;

export const horses={
  redHare:'Red Hare: a huge, powerful horse, one even glowing charcoal-red from head to tail, mane and tail included, with no white or black patches',
  dilu:'Dilu: a strong dark-gray horse with a few small white spots at the edge of its forehead and a dark groove like a tear track under each eye',
} as const;
export type Horse=keyof typeof horses;

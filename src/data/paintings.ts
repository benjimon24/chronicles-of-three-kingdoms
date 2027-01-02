// Pictures for the chapters told from a dossier. How to paint them: docs/illustrations.md. Prompts: docs/pictures/.
// To add one, save the PNG at the path `srcOf` gives and set `ready` to true. Nothing else is needed.
interface Painting {
  /** Says what the picture shows, for people who cannot see it. */
  alt:string;
  /** True once the file is in place. Until then the app shows the map or a plain title card. */
  ready:boolean;
  /**
   * The scenes this picture fills, in order, by scene ID with the chapter prefix. Guandu's scenes are its moment ID and step.
   * A section's picture fills a scene when it shows that very moment.
   */
  scenes?:string[];
  /** The part that has to stay in view on a narrow screen, from left to right, as fractions of the width. Without it, the middle 70%. */
  keep?:Span;
  /** The same for one of the old 3:1 strips. It is ignored once a normal landscape picture takes the strip's place. */
  strip?:Span;
}
export type Span=readonly [from:number,to:number];
export interface Art {src:string;alt:string;keep?:Span;strip?:Span}
/** One for every section, by moment ID. It appears on the title card, in the section bar and in the overview. Until it is painted, the section keeps a plain title card. */
export const sectionPaintings:Record<string,Painting>={
  // Yellow Turbans
  'yt-ri':{alt:'Zhang Jue raises his staff before a sea of rebels in yellow headscarves.',scenes:['yt-ri-2'],ready:true},
  'yt-pg':{alt:'Liu Bei, Guan Yu and Zhang Fei kneel together in a blossoming peach garden and swear their oath.',scenes:['yt-pg-2','yt-pg-3'],keep:[.02,.96],ready:true},
  'yt-in':{alt:'Zhang Fei whips an inspector tied to a post while Liu Bei runs up to stop him.',scenes:['yt-in-5','yt-in-6'],keep:[.12,.97],ready:true},
  'yt-zj':{alt:'Zhang Jue offers a bowl of water to a sick child while poor farmers wait in line.',ready:false},
  'yt-pl':{alt:'Tang Zhou kneels before an official at night and hands over a letter.',ready:false},
  'yt-cs':{alt:'Huangfu Song stands on a city wall in the wind as the rebel camp below burns.',ready:false},
  'yt-lz':{alt:'Liu Bei holds Zhang Fei back beside a cart where Lu Zhi sits in a cage.',ready:false},
  'yt-dz':{alt:'Dong Zhuo waves off Liu Bei, Guan Yu and Zhang Fei, who have just saved him.',ready:false},
  'yt-gz':{alt:'Huangfu Song rides through the broken gate of the rebel camp at dawn.',ready:false},
  'yt-wn':{alt:'Sun Jian stands alone on top of the wall at Wan as rebels shrink back.',ready:false},
  'yt-ht':{alt:'Huangfu Song raises his palm to stop Yan Zhong, who whispers to him by lamplight.',ready:false},
  'yt-su':{alt:'He Jin sets the crown on the head of the boy Liu Bian beside the old emperor’s coffin.',ready:false},
  // Dong Zhuo
  'dz-px':{alt:'The boy Liu Xie faces Dong Zhuo, who towers over him on horseback.',scenes:['dz-px-4','dz-px-5'],keep:[.02,1],ready:true},
  'dz-lb':{alt:'Lu Bu admires the horse Red Hare as Li Su holds out gold and jewels.',keep:[.05,.98],ready:true},
  'dz-ys':{alt:'Yuan Shao and Dong Zhuo face each other with drawn swords across a banquet hall.',scenes:['dz-ys-2'],keep:[.05,1],ready:true},
  'dz-kn':{alt:'Cao Cao kneels and offers Dong Zhuo a short jeweled blade as a gift.',ready:true},
  'dz-lu':{alt:'Cao Cao and Chen Gong stand frozen in a farm kitchen beside a tied pig.',scenes:['dz-lu-5'],keep:[.02,.97],ready:true},
  'dz-ld':{alt:'Yuan Shao stands on an altar with a raised wine bowl before the assembled lords.',keep:[.1,.8],ready:true},
  'dz-ww':{alt:'Guan Yu returns to the lords’ tent, where his cup of wine still steams.',keep:[.015,.99],ready:true},
  'dz-hl':{alt:'Liu Bei, Guan Yu and Zhang Fei circle Lu Bu on horseback below Hulao Pass.',keep:[.005,.997],ready:true},
  'dz-bl':{alt:'Crowds are driven out of Luoyang as the city burns behind them.',keep:[.09,.96],ready:true},
  'dz-ch':{alt:'Cao Hong wades a moonlit river with the wounded Cao Cao on his back.',keep:[.2,.82],ready:true},
  'dz-js':{alt:'Sun Jian lifts a jade seal that glows in the light of torches beside a palace well.',scenes:['dz-js-1','dz-js-2'],keep:[.3,.95],ready:true},
  'dz-dc':{alt:'Diaochan turns away in tears as Lu Bu reaches for her. Dong Zhuo watches from the garden gate.',scenes:['dz-dc-5'],keep:[.05,.96],ready:true},
  'dz-kd':{alt:'Lu Bu levels his halberd at Dong Zhuo, who has fallen from his carriage at the palace gate.',keep:[.03,.94],ready:true},
  'dz-hj':{alt:'He Jin walks alone into the palace while eunuchs push the gate shut behind him.',ready:false},
  'dz-sj':{alt:'Zu Mao, wearing Sun Jian’s red headcloth, draws Hua Xiong’s riders away from him at night.',ready:false},
  'dz-sl':{alt:'Sun Jian kneels and weeps in the burned ruins of Luoyang.',ready:false},
  'dz-wy':{alt:'Lu Bu leans from his horse and holds out a hand to Wang Yun, who will not take it.',ready:false},
  // Cao Cao's Revenge
  'cc-mh':{alt:'Dian Wei holds up a huge army flag with one hand in a storm as Cao Cao watches.',scenes:['cc-mh-4','cc-mh-5'],strip:[.15,.75],ready:true},
  'cc-fa':{alt:'Cao Cao collapses in grief on the floor of a hall as his officers rush to hold him.',scenes:['cc-fa-5'],keep:[.28,1],ready:true},
  'cc-xz':{alt:'Cao Cao rides in white mourning clothes at the head of an army with white flags as families flee.',keep:[.05,.8],ready:true},
  'cc-bh':{alt:'Taishi Ci draws his bow over the rump of his galloping chestnut horse as Yellow Turban riders scatter.',ready:true},
  'cc-pw':{alt:'Dian Wei plants his feet and points his twin crescent halberds at the charging riders as arrows fall around him.',keep:[.12,.92],ready:true},
  'cc-pb':{alt:'Cao Cao hides his face with his sleeve as Lu Bu reaches out his halberd in a burning street.',strip:[.04,.9],ready:true},
  'cc-tq':{alt:'Dying Tao Qian points to his heart while Liu Bei kneels beside his bed.',scenes:['cc-tq-1','cc-tq-2'],keep:[.1,.92],ready:true},
  'cc-xc':{alt:'Dian Wei and Xu Chu fight on exhausted horses at sunset.',keep:[.08,.92],ready:true},
  'cc-ar':{alt:'Cao Cao weeps before a wooden statue of his friend Bao Xin.',ready:false},
  'cc-lx':{alt:'Zhang Fei and Liu Bei charge toward the besieged city of Tan.',ready:false},
  'cc-lb':{alt:'Lu Bu rides through the open gate of a town that has gone over to him.',ready:false},
  'cc-of':{alt:'Tao Qian holds out the seal of Xu Province, and Liu Bei pushes it away.',ready:false},
  'cc-pd':{alt:'Cao Cao pretends to be dead with one eye open while his soldiers wail around him.',ready:false},
  'cc-dt':{alt:'Cao Cao hides his army behind a dike while Lu Bu burns an empty wood.',ready:false},
  'cc-wl':{alt:'Lu Bu reaches for the seal that Liu Bei offers and sees Guan Yu and Zhang Fei glaring.',ready:false},
  // The Emperor and the Tigers
  'et-lm':{alt:'Liu Bei holds Zhang Fei tightly and pulls the sword from his hand while Guan Yu looks on.',keep:[.1,.88],ready:true},
  'et-st':{alt:'Sun Ce and Taishi Ci grapple on the ground, one holding a short halberd and the other a helmet.',keep:[.1,.94],ready:true},
  'et-ha':{alt:'Lu Bu draws his bow at a halberd planted in a camp gate while Liu Bei and Ji Ling hold their breath.',scenes:['et-ha-7'],keep:[.02,.98],ready:true},
  'et-wc':{alt:'Dian Wei blocks a burning camp gate alone, swinging a soldier in each hand.',scenes:['et-wc-5'],keep:[.2,.77],ready:true},
  'et-gq':{alt:'Li Jue’s soldiers drag the young emperor away in a cart as the palace burns.',ready:false},
  'et-fl':{alt:'The young emperor looks out of his carriage at the soldiers who block the bridge.',ready:false},
  'et-rv':{alt:'The emperor is let down a cliff in a band of silk to a boat on the Yellow River.',ready:false},
  'et-rc':{alt:'The young emperor stands among weeds and broken walls as his ministers bow.',ready:false},
  'et-te':{alt:'Cao Cao bows beside the emperor’s carriage and points down a road lined with his soldiers.',ready:false},
  'et-xh':{alt:'Xu Huang’s axe meets Xu Chu’s saber as Cao Cao watches from a hill.',ready:false},
  'et-tt':{alt:'Liu Bei spreads his arms to keep Zhang Fei from attacking Lu Bu.',ready:false},
  'et-dr':{alt:'Zhang Fei, drunk, holds out a bowl of wine that Cao Bao refuses.',ready:false},
  'et-sc':{alt:'Sun Ce holds out a box with the jade seal, and Yuan Shu reaches for it.',ready:false},
  'et-lc':{alt:'Sun Ce smiles beside a pole in the noon sun as Taishi Ci returns with his men.',ready:false},
  'et-se':{alt:'Zhou Tai fights on foot beside the horse that carries young Sun Quan out of the city.',ready:false},
  'et-br':{alt:'Zhang Liao stops the wedding procession of Lu Bu’s daughter on the road.',ready:false},
  'et-ys':{alt:'Yuan Shu, dressed as emperor, holds up the jade seal before doubtful courtiers.',ready:false},
  'et-sh':{alt:'Cao Cao lays a hand on the shoulder of Wang Hou, who stares at him in disbelief.',ready:false},
  // The Fall of Lu Bu
  'lb-ha':{alt:'Cao Cao cuts off his own hair with his sword beside a trampled wheat field as his army watches.',scenes:['lb-ha-5'],keep:[.22,.95],ready:true},
  'lb-ey':{alt:'Xiahou Dun on horseback holds up the arrow he has pulled from his eye and glares at the enemy line.',scenes:['lb-ey-7'],keep:[.2,.8],ready:true},
  'lb-wg':{alt:'Lu Bu, bound with ropes, looks up at Cao Cao and Liu Bei, who sit side by side in a gate tower.',scenes:['lb-wg-7'],keep:[.18,.97],ready:true},
  'lb-pw':{alt:'Cao Cao points at Liu Bei across a table with green plums and warm wine under a black storm sky.',scenes:['lb-pw-6'],keep:[.05,.97],ready:true},
  'lb-tc':{alt:'Guan Yu stands on a small hill at dawn, ringed by soldiers, as Zhang Liao comes up to him unarmed.',scenes:['lb-tc-4'],keep:[.1,.88],ready:true},
  'lb-jx':{alt:'Jia Xu holds the bridle of Zhang Xiu’s horse to stop him from chasing Cao Cao.',ready:false},
  'lb-xp':{alt:'Lu Bu chases Liu Bei through the gate of Xiaopei as archers hold their arrows.',ready:false},
  'lb-cd':{alt:'Chen Deng smiles down from the wall at Lu Bu, who is shut out of his own city.',ready:false},
  'lb-wf':{alt:'Lu Bu sits between his wife and Diaochan as Chen Gong walks out into the snow.',ready:false},
  'lb-dt':{alt:'Lu Bu, his daughter tied to his back, finds Guan Yu and Zhang Fei blocking the road.',ready:false},
  'lb-fl':{alt:'Cao Cao looks down from a hill at the flooded city of Xiapi.',ready:false},
  'lb-zl':{alt:'Guan Yu kneels to ask for Zhang Liao’s life while Liu Bei holds Cao Cao’s sword arm.',ready:false},
  'lb-hu':{alt:'Cao Cao rides in front of the emperor to take the cheers, and Liu Bei holds Guan Yu back.',ready:false},
  'lb-be':{alt:'The emperor hands a robe and a jade belt to Dong Cheng while Empress Fu watches the door.',ready:false},
  'lb-gz':{alt:'Gongsun Zan looks down from his tower at the fires of Yuan Shao’s army.',ready:false},
  'lb-cg':{alt:'Liu Bei rides out of Xuchang at sunrise with Guan Yu and Zhang Fei.',ready:false},
  'lb-cz':{alt:'Guan Yu raises his blade at Che Zhou on a drawbridge by torchlight.',ready:false},
  'lb-pd':{alt:'Cao Cao takes the hand of Zhang Xiu, who kneels before him.',ready:false},
  'lb-mh':{alt:'Mi Heng beats a drum in ragged clothes before Cao Cao and his weeping guests.',ready:false},
  'lb-jp':{alt:'Ji Ping holds out a steaming cup to Cao Cao, who does not take it.',ready:false},
  'lb-br':{alt:'Zhang Fei reins in his horse in an empty camp as fires spring up around him.',ready:false},
  'lb-sc':{alt:'Sun Ce, dying, passes his seal to his weeping young brother Sun Quan.',ready:false},
  // Guandu
  'guandu-m1':{alt:'An illustration of ferries carrying the advance force across the Yellow River.',strip:[0,.6],ready:true},
  'guandu-m2':{alt:'Guan Yu charges toward Yan Liang on horseback at Baima Ford.',strip:[.08,.95],ready:true},
  'guandu-m2b-yanjin':{alt:'Blue-bannered riders ambush northern cavalry beside abandoned supply wagons at Yanjin.',strip:[.18,.74],ready:true},
  'guandu-return':{alt:'Guan Yu rides away from Cao Cao’s camp, leaving a letter and wrapped gifts behind.',scenes:['guandu-return-3'],strip:[.3,.82],ready:true},
  'guandu-m3':{alt:'Soldiers operate a wooden catapult opposite the siege towers at Guandu.',strip:[.05,.8],ready:true},
  'guandu-m3b-xuyou':{alt:'Xu You leans over a map with Cao Cao by lamplight in the command tent.',scenes:['guandu-m3b-xuyou-4'],strip:[.08,.95],ready:true},
  'guandu-m4':{alt:'Cao Cao signals for silence as soldiers carrying kindling creep through reeds toward Wuchao by moonlight.',strip:[.3,.95],ready:true},
  'guandu-m4b-defection':{alt:'Zhang He and Gao Lan approach Cao Cao’s camp as Wuchao burns in the distance.',strip:[.28,.95],ready:true},
  'guandu-m5':{alt:'Two officers watch Cao Cao burn the letters found in Yuan Shao’s camp.',scenes:['guandu-m5-4'],strip:[.05,.92],ready:true},
  'guandu-op':{alt:'Yuan Shao looks out over his huge army with Liu Bei behind him.',ready:false},
  'guandu-gf':{alt:'Guan Yu bows to Cao Cao, who has given him the horse Red Hare.',ready:false},
  'guandu-bm':{alt:'Cao Cao and his frightened generals look down at Yan Liang, who waits alone on the plain.',ready:false},
  'guandu-bl':{alt:'Liu Bei stands calm between two guards while Yuan Shao shouts at him.',ready:false},
  'guandu-wc':{alt:'Liu Bei writes a letter in tears by candlelight as a messenger waits.',ready:false},
  'guandu-fp':{alt:'Guan Yu, with a carriage behind him, faces the guards of a mountain pass.',ready:false},
  'guandu-tf':{alt:'Tian Feng sits calmly in his cell as a messenger brings in a sword.',ready:false},
  'guandu-ca':{alt:'Yuan Shao flees along a road while soldiers rise from the woods on both sides.',ready:false},
  'guandu-ys':{alt:'The brothers Yuan Tan and Yuan Shang cross swords below the walls of Ye.',ready:false},
  'guandu-sp':{alt:'Shen Pei kneels facing north on the execution ground as Cao Cao looks on.',ready:false},
  'guandu-xy':{alt:'Xu You points at the gate with his whip and laughs while Xu Chu glares at him.',ready:false},
  'guandu-gj':{alt:'Guo Jia, ill in a cart, points the way across the desert to Cao Cao.',ready:false},
  // The Sleeping Dragon
  'sd-ts':{alt:'Liu Bei’s horse leaps out of a rushing stream toward the far bank while riders pull up behind him.',scenes:['sd-ts-5'],keep:[.18,.8],ready:true},
  'sd-sn':{alt:'Liu Bei bows in falling snow to an old man who rides over a small bridge on a donkey.',scenes:['sd-sn-4'],keep:[.08,.95],ready:true},
  'sd-lz':{alt:'Liu Bei stands at the foot of the steps while Zhuge Liang sleeps in a thatched house.',scenes:['sd-lz-1'],keep:[.03,.97],ready:true},
  'sd-rd':{alt:'Zhao Yun gallops through Cao Cao’s soldiers with a baby held against his chest under his armor.',scenes:['sd-rd-4'],keep:[.13,.8],ready:true},
  'sd-br':{alt:'Zhang Fei sits alone on his horse on a wooden bridge and roars at an army across the river.',scenes:['sd-br-2'],keep:[.17,.92],ready:true},
  'sd-zy':{alt:'Zhao Yun cuts a way through the torches for Liu Bei at night.',ready:false},
  'sd-th':{alt:'Liu Bei weeps at dinner with Liu Biao while Lady Cai listens behind a screen.',ready:false},
  'sd-wm':{alt:'The hermit Sima Hui claps and laughs, and Liu Bei leans forward to ask him more.',ready:false},
  'sd-xs':{alt:'Xu Shu points out the weak spot in Cao Ren’s formation to Liu Bei and Zhao Yun.',ready:false},
  'sd-lt':{alt:'Xu Shu gallops back along the road, and Liu Bei runs to meet him.',ready:false},
  'sd-xm':{alt:'Xu Shu kneels before his mother, who strikes the table in anger.',ready:false},
  'sd-gn':{alt:'Gan Ning cuts the rope of a great warship from the bow of a small boat.',ready:false},
  'sd-lq':{alt:'Zhuge Liang looks down from an attic whose ladder is gone as Liu Qi begs him for help.',ready:false},
  'sd-bw':{alt:'Xiahou Dun reins in his horse on a narrow road with burning reeds on both sides.',ready:false},
  'sd-kr':{alt:'Two small boys play on at their board game as soldiers reach the door.',ready:false},
  'sd-lc':{alt:'The boy Liu Cong holds a brush over a letter of surrender as Lady Cai and Cai Mao press him.',ready:false},
  'sd-xf':{alt:'Liu Bei and Zhuge Liang drink wine under parasols on a hill above Xu Chu’s army.',ready:false},
  'sd-pp':{alt:'Liu Bei walks among a great crowd of refugees and helps an old man along.',ready:false},
  'sd-tx':{alt:'The boy Liu Cong kneels and holds up his seal to Cao Cao at the gate of Xiangyang.',ready:false},
  'sd-cb':{alt:'Zhang Fei drags Liu Bei away from the waking refugees as horsemen come over the hill.',ready:false},
  'sd-mi':{alt:'Lady Mi, sitting by a well, holds out the baby A Dou to Zhao Yun.',ready:false},
  'sd-hf':{alt:'Guan Yu rides out from behind a hill and brings Cao Cao to a halt.',ready:false},
  'sd-se':{alt:'Zhuge Liang sails away with Lu Su, looking back at Liu Bei on the bank.',ready:false},
  // Red Cliffs
  'rc-de':{alt:'Sun Quan brings his sword down on the corner of his desk as his ministers and generals look on.',scenes:['rc-de-3'],keep:[.18,.82],ready:true},
  'rc-ar':{alt:'Straw-covered boats bristle with arrows in thick fog while Zhuge Liang calmly pours wine.',scenes:['rc-ar-6'],keep:[.06,.72],ready:true},
  'rc-po':{alt:'Cao Cao stands at the bow of his flagship under a full moon with a lance across his arm.',scenes:['rc-po-3','rc-po-4','rc-po-5','rc-po-6'],keep:[.32,.92],ready:true},
  'rc-al':{alt:'Zhuge Liang stands barefoot on a tiered altar at night as flags around him begin to stream in the wind.',scenes:['rc-al-3'],keep:[.25,.78],ready:true},
  'rc-fi':{alt:'Burning boats with full sails drive into a long wall of chained warships.',keep:[.3,.98],ready:true},
  'rc-hr':{alt:'Guan Yu turns his red horse aside on a muddy road as Cao Cao and his ragged officers ride past.',scenes:['rc-hr-4'],keep:[.08,.87],ready:true},
  'rc-ls':{alt:'Sun Quan holds Lu Su’s hand outside the hall where his ministers whisper.',ready:false},
  'rc-sc':{alt:'Zhuge Liang stands alone before two rows of ministers in tall black hats.',ready:false},
  'rc-pq':{alt:'Sun Quan turns away from Zhuge Liang in anger, and Lu Su looks on in horror.',ready:false},
  'rc-qi':{alt:'Zhou Yu jumps up and points north while Zhuge Liang hides a smile.',ready:false},
  'rc-gy':{alt:'Zhou Yu freezes with a cup in his hand as Guan Yu stares at him from behind Liu Bei.',ready:false},
  'rc-jg':{alt:'Jiang Gan reads a stolen letter while Zhou Yu pretends to sleep.',ready:false},
  'rc-hg':{alt:'Zhou Yu points at Huang Gai, who kneels between two guards, and the generals beg for mercy.',ready:false},
  'rc-kz':{alt:'Kan Ze laughs as guards drag him away from Cao Cao.',ready:false},
  'rc-pt':{alt:'Pang Tong shows Cao Cao how to chain his ships together.',ready:false},
  'rc-ew':{alt:'Zhou Yu stares at a flag that blows the wrong way.',ready:false},
  'rc-pl':{alt:'Guan Yu signs a pledge in front of Zhuge Liang and Liu Bei.',ready:false},
  'rc-la':{alt:'Cao Cao laughs on his horse in the middle of his ruined army.',ready:false},
};
/** The few iconic scenes that a section’s picture does not show. The picture covers the map. Each fills the scene it is named after unless `scenes` says more. */
export const scenePaintings:Record<string,Painting>={
  // Dong Zhuo
  'dz-kn-1':{alt:'Cao Cao laughs while Wang Yun and the ministers weep at a banquet.',keep:[.12,.72],ready:true},
  'dz-kn-3':{alt:'Cao Cao draws the blade behind Dong Zhuo, who lies facing the wall.',keep:[.13,.98],ready:true},
  'dz-kn-4':{alt:'Dong Zhuo sees Cao Cao’s raised blade in a bronze mirror and turns on him.',keep:[.12,.95],ready:true},
  'dz-lb-4':{alt:'Lu Bu stands in a tent doorway with a bare sword as Ding Yuan looks up from reading by a candle.',keep:[.08,.98],ready:true},
  'dz-lu-2':{alt:'Chen Gong unties Cao Cao in a dark cell by lantern light.',keep:[.05,.82],ready:true},
  'dz-lu-7':{alt:'Cao Cao sits cold-eyed on his horse on a dark road while Chen Gong stares at him in horror. A donkey stands alone behind them.',keep:[.25,.95],ready:true},
  'dz-ld-3':{alt:'A boy in white robes embraces his mother while Li Ru waits with a cup on a tray.',keep:[.05,.95],ready:true},
  'dz-ww-3':{alt:'Cao Cao offers a steaming cup of wine to Guan Yu before the great lords. Guan Yu holds up his palm.',keep:[.18,.88],ready:true},
  'dz-dc-2':{alt:'Old Wang Yun kneels before Diaochan in a moonlit garden.',scenes:['dz-dc-2','dz-dc-3'],keep:[.08,.86],ready:true},
  'dz-dc-6':{alt:'Dong Zhuo hurls a halberd at Lu Bu, who runs across a garden bridge.',keep:[.02,.99],ready:true},
  // Guandu
  'guandu-br-3':{alt:'On a bridge, Guan Yu sits on Red Hare and lifts a robe on the tip of his blade as Cao Cao watches.',keep:[.1,.98],ready:true},
  'guandu-gc-5':{alt:'Zhang Fei levels his spear at Guan Yu outside a small walled town while two women call out from a carriage.',keep:[.15,.98],ready:true},
  'guandu-re-3':{alt:'Guan Yu and Liu Bei hold each other’s hands in tears at a farm gate.',keep:[.1,.85],ready:true},
};
const folders:Record<string,string>={yt:'yellow-turbans',dz:'dong-zhuo',cc:'cao-cao-revenge',et:'emperor-and-tigers',lb:'fall-of-lu-bu',sd:'sleeping-dragon',rc:'red-cliffs'};
/** Sections whose title card uses one of the pictures from the story itself. */
export const titleFromScene:Record<string,string>={'guandu-br':'guandu-br-3','guandu-gc':'guandu-gc-5','guandu-re':'guandu-re-3'};
const files:Record<string,string>={'guandu-m4':'guandu-m4-night','guandu-m5':'guandu-m5-letters'};
export const srcOf=(id:string)=>id.startsWith('guandu-')?'/assets/guandu/'+(files[id]??id)+'.png':'/assets/'+folders[id.slice(0,2)]+'/'+id.slice(3)+'.png';
/** Which picture belongs behind each scene, painted or not. */
export const pictureOf=new Map([
  ...Object.entries(sectionPaintings).flatMap(([id,p])=>(p.scenes??[]).map(scene=>[scene,id] as const)),
  ...Object.entries(scenePaintings).flatMap(([id,p])=>(p.scenes??[id]).map(scene=>[scene,id] as const)),
]);
const show=(id:string|undefined,painting:Painting|undefined):Art|undefined=>
  id&&painting?.ready?{src:srcOf(id),alt:painting.alt,keep:painting.keep,strip:painting.strip}:undefined;
export const sectionPainting=(id:string)=>show(id,sectionPaintings[id])??show(titleFromScene[id],scenePaintings[titleFromScene[id]]);
export function scenePainting(scene:string) {
  const id=pictureOf.get(scene);
  return show(id,id===undefined?undefined:sectionPaintings[id]??scenePaintings[id]);
}

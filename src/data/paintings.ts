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
}
/** For sections with an iconic moment, by moment ID. The others keep a plain title card. It appears on the title card, in the section bar and in the overview. */
export const sectionPaintings:Record<string,Painting>={
  // Yellow Turbans
  'yt-ri':{alt:'Zhang Jue raises his staff before a sea of rebels in yellow headscarves.',scenes:['yt-ri-2'],ready:true},
  'yt-pg':{alt:'Liu Bei, Guan Yu and Zhang Fei kneel together in a blossoming peach garden and swear their oath.',scenes:['yt-pg-2','yt-pg-3'],ready:true},
  'yt-in':{alt:'Zhang Fei whips an inspector tied to a post while Liu Bei runs up to stop him.',scenes:['yt-in-5','yt-in-6'],ready:true},
  // Dong Zhuo
  'dz-px':{alt:'The boy Liu Xie faces Dong Zhuo, who towers over him on horseback.',scenes:['dz-px-4','dz-px-5'],ready:true},
  'dz-lb':{alt:'Lu Bu admires the horse Red Hare as Li Su holds out gold and jewels.',ready:true},
  'dz-ys':{alt:'Yuan Shao and Dong Zhuo face each other with drawn swords across a banquet hall.',scenes:['dz-ys-2'],ready:true},
  'dz-kn':{alt:'Cao Cao kneels and offers Dong Zhuo a short jeweled blade as a gift.',ready:true},
  'dz-lu':{alt:'Cao Cao and Chen Gong stand frozen in a farm kitchen beside a tied pig.',scenes:['dz-lu-5'],ready:true},
  'dz-ld':{alt:'Yuan Shao stands on an altar with a raised wine bowl before the assembled lords.',ready:true},
  'dz-ww':{alt:'Guan Yu returns to the lords’ tent, where his cup of wine still steams.',ready:true},
  'dz-hl':{alt:'Liu Bei, Guan Yu and Zhang Fei circle Lu Bu on horseback below Hulao Pass.',ready:true},
  'dz-bl':{alt:'Crowds are driven out of Luoyang as the city burns behind them.',ready:true},
  'dz-ch':{alt:'Cao Hong wades a moonlit river with the wounded Cao Cao on his back.',ready:true},
  'dz-js':{alt:'Sun Jian lifts a jade seal that glows in the light of torches beside a palace well.',scenes:['dz-js-1','dz-js-2'],ready:true},
  'dz-dc':{alt:'Diaochan turns away in tears from Lu Bu in a garden pavilion.',scenes:['dz-dc-5'],ready:true},
  'dz-kd':{alt:'Lu Bu levels his halberd at Dong Zhuo, who has fallen from his carriage at the palace gate.',ready:true},
  // Cao Cao's Revenge
  'cc-mh':{alt:'Dian Wei holds up a huge army flag with one hand in a storm as Cao Cao watches.',scenes:['cc-mh-4','cc-mh-5'],ready:true},
  'cc-fa':{alt:'Cao Cao collapses in grief on the floor of a hall as his officers rush to hold him.',scenes:['cc-fa-5'],ready:true},
  'cc-xz':{alt:'Cao Cao rides in white mourning clothes at the head of an army with white flags as families flee.',ready:true},
  'cc-bh':{alt:'Taishi Ci turns in the saddle and draws his bow while rebels hold back around him.',ready:true},
  'cc-pw':{alt:'Dian Wei walks alone through a rain of arrows with short halberds in his hands.',ready:true},
  'cc-pb':{alt:'Cao Cao hides his face with his sleeve as Lu Bu reaches out his halberd in a burning street.',ready:true},
  'cc-tq':{alt:'Dying Tao Qian points to his heart while Liu Bei kneels beside his bed.',scenes:['cc-tq-1','cc-tq-2'],ready:true},
  'cc-xc':{alt:'Dian Wei and Xu Chu fight on exhausted horses at sunset.',ready:true},
  // The Emperor and the Tigers
  'et-lm':{alt:'Liu Bei holds Zhang Fei tightly and pulls the sword from his hand while Guan Yu looks on.',ready:true},
  'et-st':{alt:'Sun Ce and Taishi Ci grapple on the ground, one holding a short halberd and the other a helmet.',ready:true},
  'et-ha':{alt:'Lu Bu draws his bow at a halberd planted in a camp gate while Liu Bei and Ji Ling hold their breath.',scenes:['et-ha-7'],ready:true},
  'et-wc':{alt:'Dian Wei blocks a burning camp gate alone, swinging a soldier in each hand.',scenes:['et-wc-5'],ready:true},
  // The Fall of Lu Bu
  'lb-ha':{alt:'Cao Cao cuts off his own hair with his sword beside a trampled wheat field as his army watches.',scenes:['lb-ha-5'],ready:true},
  'lb-ey':{alt:'Xiahou Dun on horseback holds up the arrow he has pulled from his eye and glares at the enemy line.',scenes:['lb-ey-7'],ready:true},
  'lb-wg':{alt:'Lu Bu, bound with ropes, looks up at Cao Cao and Liu Bei, who sit side by side in a gate tower.',scenes:['lb-wg-7'],ready:true},
  'lb-pw':{alt:'Cao Cao points at Liu Bei across a table with green plums and warm wine under a black storm sky.',scenes:['lb-pw-6'],ready:true},
  'lb-tc':{alt:'Guan Yu stands on a small hill at dawn, ringed by soldiers, as Zhang Liao comes up to him unarmed.',scenes:['lb-tc-4'],ready:true},
  // The Sleeping Dragon
  'sd-ts':{alt:'Liu Bei’s horse leaps out of a rushing stream toward the far bank while riders pull up behind him.',scenes:['sd-ts-5'],ready:true},
  'sd-sn':{alt:'Liu Bei bows in falling snow to an old man who rides over a small bridge on a donkey.',scenes:['sd-sn-4'],ready:true},
  'sd-lz':{alt:'Liu Bei stands at the foot of the steps while Zhuge Liang sleeps in a thatched house.',scenes:['sd-lz-1'],ready:true},
  'sd-rd':{alt:'Zhao Yun gallops through Cao Cao’s soldiers with a baby held against his chest under his armor.',scenes:['sd-rd-4'],ready:true},
  'sd-br':{alt:'Zhang Fei sits alone on his horse on a wooden bridge and roars at an army across the river.',scenes:['sd-br-2'],ready:true},
  // Red Cliffs
  'rc-de':{alt:'Sun Quan brings his sword down on the corner of his desk as his ministers and generals look on.',scenes:['rc-de-3'],ready:true},
  'rc-ar':{alt:'Straw-covered boats bristle with arrows in thick fog while Zhuge Liang calmly pours wine.',scenes:['rc-ar-6'],ready:true},
  'rc-po':{alt:'Cao Cao stands at the bow of his flagship under a full moon with a lance across his arm.',scenes:['rc-po-3','rc-po-4','rc-po-5','rc-po-6'],ready:true},
  'rc-al':{alt:'Zhuge Liang stands barefoot on a tiered altar at night as flags around him begin to stream in the wind.',scenes:['rc-al-3'],ready:true},
  'rc-fi':{alt:'Burning boats with full sails drive into a long wall of chained warships.',ready:true},
  'rc-hr':{alt:'Guan Yu turns his red horse aside on a muddy road as Cao Cao and his ragged officers ride past.',scenes:['rc-hr-4'],ready:true},
};
/** The few iconic scenes that a section’s picture does not show. The picture covers the map. Each fills the scene it is named after unless `scenes` says more. */
export const scenePaintings:Record<string,Painting>={
  // Dong Zhuo
  'dz-kn-1':{alt:'Cao Cao laughs while Wang Yun and the ministers weep at a banquet.',ready:true},
  'dz-kn-3':{alt:'Cao Cao draws the blade behind Dong Zhuo, who lies facing the wall.',ready:true},
  'dz-kn-4':{alt:'Dong Zhuo sees Cao Cao’s raised blade in a bronze mirror and turns on him.',ready:true},
  'dz-lb-4':{alt:'Lu Bu stands in a tent doorway with a bare sword as Ding Yuan looks up from reading by a candle.',ready:true},
  'dz-lu-2':{alt:'Chen Gong unties Cao Cao in a dark cell by lantern light.',ready:true},
  'dz-lu-7':{alt:'Cao Cao sits cold-eyed on his horse on a dark road while Chen Gong stares at him in horror. A donkey stands alone behind them.',ready:true},
  'dz-ld-3':{alt:'A boy in white robes embraces his mother while Li Ru waits with a cup on a tray.',ready:true},
  'dz-ww-3':{alt:'Cao Cao offers a steaming cup of wine to Guan Yu before the great lords. Guan Yu holds up his palm.',ready:true},
  'dz-dc-2':{alt:'Old Wang Yun kneels before Diaochan in a moonlit garden.',scenes:['dz-dc-2','dz-dc-3'],ready:true},
  'dz-dc-6':{alt:'Dong Zhuo hurls a halberd at Lu Bu, who runs across a garden bridge.',ready:true},
  // Guandu
  'guandu-br-3':{alt:'On a bridge, Guan Yu sits on Red Hare and lifts a robe on the tip of his blade as Cao Cao watches.',ready:true},
  'guandu-gc-5':{alt:'Zhang Fei levels his spear at Guan Yu outside a small walled town while two women call out from a carriage.',ready:true},
  'guandu-re-3':{alt:'Guan Yu and Liu Bei hold each other’s hands in tears at a farm gate.',ready:true},
};
const folders:Record<string,string>={yt:'yellow-turbans',dz:'dong-zhuo',cc:'cao-cao-revenge',et:'emperor-and-tigers',lb:'fall-of-lu-bu',sd:'sleeping-dragon',rc:'red-cliffs'};
export const srcOf=(id:string)=>id.startsWith('guandu-')?'/assets/guandu/'+id+'.png':'/assets/'+folders[id.slice(0,2)]+'/'+id.slice(3)+'.png';
// These paintings predate the landscape prompts. Keep the entire mounted group in frame.
export const panoramas=new Set([
  'yt-ri','yt-pg','dz-kn','dz-ww','dz-hl','dz-bl','dz-dc','dz-kd','cc-mh','cc-bh','cc-pw','cc-pb',
].map(srcOf));
/** Which picture belongs behind each scene, painted or not. */
export const pictureOf=new Map([
  ...Object.entries(sectionPaintings).flatMap(([id,p])=>(p.scenes??[]).map(scene=>[scene,id] as const)),
  ...Object.entries(scenePaintings).flatMap(([id,p])=>(p.scenes??[id]).map(scene=>[scene,id] as const)),
]);
const show=(id:string|undefined,painting:Painting|undefined)=>id&&painting?.ready?{src:srcOf(id),alt:painting.alt}:undefined;
export const sectionPainting=(id:string)=>show(id,sectionPaintings[id]);
export function scenePainting(scene:string) {
  const id=pictureOf.get(scene);
  return show(id,id===undefined?undefined:sectionPaintings[id]??scenePaintings[id]);
}

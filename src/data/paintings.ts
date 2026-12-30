// Pictures for the chapters told from a dossier. Prompts and rules: docs/illustrations.md.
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
/** One for each section, by moment ID. It appears on the title card, in the section bar and in the overview. */
export const sectionPaintings:Record<string,Painting>={
  // Yellow Turbans
  'yt-zj':{alt:'Zhang Jue hands a bowl of charmed water to a sick farmer while a crowd kneels around him.',ready:false},
  'yt-pl':{alt:'Tang Zhou kneels before court officials at night and hands over the rebels’ secret letter.',ready:false},
  'yt-ri':{alt:'Zhang Jue raises his staff before a sea of rebels in yellow headscarves.',scenes:['yt-ri-2'],ready:false},
  'yt-pg':{alt:'Liu Bei, Guan Yu and Zhang Fei kneel together in a blossoming peach garden and swear their oath.',scenes:['yt-pg-2','yt-pg-3'],ready:false},
  'yt-cs':{alt:'Huangfu Song rides out of a gate at night as fire races through the rebel camp.',ready:false},
  'yt-lz':{alt:'Lu Zhi sits locked in a prison cart while Liu Bei and his brothers look on.',ready:false},
  'yt-dz':{alt:'Dong Zhuo turns away coldly from Liu Bei, Guan Yu and Zhang Fei, who have just saved him.',scenes:['yt-dz-4'],ready:false},
  'yt-gz':{alt:'Huangfu Song’s cavalry bursts into the rebel camp at dawn.',ready:false},
  'yt-wn':{alt:'Sun Jian climbs alone onto the wall of Wan, sword in hand.',ready:false},
  'yt-ht':{alt:'Huangfu Song turns away as Yan Zhong urges him to take the empire.',scenes:['yt-ht-2','yt-ht-3'],ready:false},
  'yt-in':{alt:'Zhang Fei whips an inspector tied to a post while Liu Bei runs up to stop him.',scenes:['yt-in-5','yt-in-6'],ready:false},
  'yt-su':{alt:'He Jin and Yuan Shao stand armed before the dead emperor’s coffin.',scenes:['yt-su-3'],ready:false},
  // Dong Zhuo
  'dz-hj':{alt:'He Jin walks alone through a palace gate where armed eunuchs wait in the shadows.',scenes:['dz-hj-3'],ready:false},
  'dz-px':{alt:'The boy Liu Xie faces Dong Zhuo, who towers over him on horseback.',scenes:['dz-px-4','dz-px-5'],ready:false},
  'dz-lb':{alt:'Lu Bu admires the horse Red Hare as Li Su holds out gold and jewels.',ready:false},
  'dz-ys':{alt:'Yuan Shao and Dong Zhuo face each other with drawn swords across a banquet hall.',scenes:['dz-ys-2'],ready:false},
  'dz-kn':{alt:'Cao Cao kneels and offers Dong Zhuo a short jeweled blade as a gift.',ready:false},
  'dz-lu':{alt:'Cao Cao and Chen Gong stand frozen in a farm kitchen beside a tied pig.',scenes:['dz-lu-5'],ready:false},
  'dz-ld':{alt:'Yuan Shao stands on an altar with a raised wine bowl before the assembled lords.',ready:false},
  'dz-sj':{alt:'Sun Jian flees through burning tents at night in his bright red headcloth.',ready:false},
  'dz-ww':{alt:'Guan Yu returns to the lords’ tent, where his cup of wine still steams.',ready:false},
  'dz-hl':{alt:'Liu Bei, Guan Yu and Zhang Fei circle Lu Bu on horseback below Hulao Pass.',ready:false},
  'dz-bl':{alt:'Crowds are driven out of Luoyang as the city burns behind them.',ready:false},
  'dz-ch':{alt:'Cao Hong wades a moonlit river with the wounded Cao Cao on his back.',ready:false},
  'dz-sl':{alt:'Sun Jian kneels weeping in the ruins of the imperial temple.',scenes:['dz-sl-6'],ready:false},
  'dz-js':{alt:'Sun Jian lifts a jade seal that glows in the light of torches beside a palace well.',scenes:['dz-js-1','dz-js-2'],ready:false},
  'dz-dc':{alt:'Diaochan turns away in tears from Lu Bu in a garden pavilion.',scenes:['dz-dc-5'],ready:false},
  'dz-kd':{alt:'Lu Bu levels his halberd at Dong Zhuo, who has fallen from his carriage at the palace gate.',ready:false},
  'dz-wy':{alt:'Wang Yun stands on a gate tower beside the boy emperor above a besieging army.',scenes:['dz-wy-9'],ready:false},
  // Cao Cao's Revenge
  'cc-ar':{alt:'Cao Cao weeps before a wooden figure of his friend Bao Xin while his soldiers stand by.',scenes:['cc-ar-6'],ready:false},
  'cc-mh':{alt:'Dian Wei holds up a huge army flag with one hand in a storm as Cao Cao watches.',scenes:['cc-mh-4','cc-mh-5'],ready:false},
  'cc-fa':{alt:'Zhang Kai looks at carts full of treasure outside an old temple in the rain.',ready:false},
  'cc-xz':{alt:'Cao Cao rides in white mourning clothes at the head of an army with white flags as families flee.',ready:false},
  'cc-bh':{alt:'Taishi Ci turns in the saddle and draws his bow while rebels hold back around him.',ready:false},
  'cc-lx':{alt:'Old Tao Qian holds out a seal to Liu Bei, who steps back in alarm.',scenes:['cc-lx-6','cc-lx-7'],ready:false},
  'cc-lb':{alt:'Lu Bu rides through an open city gate as townspeople and soldiers bow to him.',ready:false},
  'cc-of':{alt:'Liu Bei holds Zhao Yun’s hand in farewell on a country road, both in tears.',ready:false},
  'cc-pw':{alt:'Dian Wei walks alone through a rain of arrows with short halberds in his hands.',ready:false},
  'cc-pb':{alt:'Cao Cao hides his face with his sleeve as Lu Bu reaches out his halberd in a burning street.',ready:false},
  'cc-pd':{alt:'Cao Cao watches from the trees as his soldiers in white mourn beside an empty coffin.',ready:false},
  'cc-tq':{alt:'Dying Tao Qian points to his heart while Liu Bei kneels beside his bed.',scenes:['cc-tq-1','cc-tq-2'],ready:false},
  'cc-xc':{alt:'Dian Wei and Xu Chu fight on exhausted horses at sunset.',ready:false},
  'cc-dt':{alt:'Lu Bu’s cavalry burns an empty wood full of flags as an army climbs over a dike behind it.',ready:false},
  'cc-wl':{alt:'Liu Bei offers a seal to Lu Bu while Guan Yu and Zhang Fei glare behind him.',scenes:['cc-wl-4'],ready:false},
};
/** Quiet scenes that have nothing to watch on the map. The picture covers it. Each fills the scene it is named after unless `scenes` says more. */
export const scenePaintings:Record<string,Painting>={
  // Yellow Turbans
  'yt-zj-2':{alt:'Emperor Ling lounges on a couch and smiles up at two eunuchs who stand over him like parents.',ready:false},
  'yt-pl-2':{alt:'Zhang Jue leans over a low table with his two brothers and plans the rising by lamplight.',ready:false},
  'yt-ri-4':{alt:'Emperor Ling stands and points in rage at a row of eunuchs who press their foreheads to the floor.',ready:false},
  'yt-pg-guest':{alt:'Liu Bei pours wine for Guan Yu in a village inn while Zhang Fei laughs beside them.',scenes:['yt-pg-guest','yt-pg-three'],ready:false},
  'yt-lz-3':{alt:'The eunuch Zuo Feng holds out an open hand, and Lu Zhi answers with a cold stare.',ready:false},
  'yt-dz-5':{alt:'Liu Bei holds Zhang Fei back by the arm outside Dong Zhuo’s tent. Zhang Fei has a blade in his hand.',scenes:['yt-dz-5','yt-dz-6'],ready:false},
  'yt-in-2':{alt:'An inspector on a raised seat jabs his finger at Liu Bei, who stands below with his head bowed.',scenes:['yt-in-2','yt-in-3'],ready:false},
  'yt-in-4':{alt:'Old villagers weep outside an office gate while Zhang Fei listens, his face darkening.',ready:false},
  'yt-su-5':{alt:'An old empress dowager points at a younger empress across a banquet table.',ready:false},
  'yt-su-7':{alt:'A secretary kneels and grips He Jin’s sleeve. He Jin laughs, and Yuan Shao watches behind him.',scenes:['yt-su-7','yt-su-8'],ready:false},
  // Dong Zhuo
  'dz-kn-1':{alt:'Cao Cao laughs while Wang Yun and the ministers weep at a banquet.',ready:false},
  'dz-kn-2':{alt:'Wang Yun hands Cao Cao a short jeweled blade.',ready:false},
  'dz-kn-3':{alt:'Cao Cao draws the blade behind Dong Zhuo, who lies facing the wall.',ready:false},
  'dz-kn-4':{alt:'Dong Zhuo sees Cao Cao’s raised blade in a bronze mirror and turns on him.',ready:false},
  'dz-hj-1':{alt:'Young Cao Cao smiles and raises one finger before He Jin, who waves him away.',ready:false},
  'dz-lb-1':{alt:'Ding Yuan stands and shouts across a banquet at Dong Zhuo. Lu Bu stands behind him with a halberd.',ready:false},
  'dz-lb-4':{alt:'Lu Bu stands in a tent doorway with a bare sword as Ding Yuan looks up from reading by a candle.',ready:false},
  'dz-ys-4':{alt:'Dong Zhuo watches as Liu Bian is led down from the throne and small Liu Xie is seated on it.',ready:false},
  'dz-lu-2':{alt:'Chen Gong unties Cao Cao in a dark cell by lantern light.',ready:false},
  'dz-lu-4':{alt:'Cao Cao listens at a wooden screen with his hand on his sword while shadows sharpen knives behind it.',ready:false},
  'dz-lu-7':{alt:'Cao Cao sits cold-eyed on his horse on a dark road while Chen Gong stares at him in horror. A donkey stands alone behind them.',ready:false},
  'dz-ld-3':{alt:'A boy in white robes embraces his mother while Li Ru waits with a cup on a tray.',ready:false},
  'dz-ww-2':{alt:'Cao Cao offers a steaming cup of wine to Guan Yu before the great lords. Guan Yu holds up his palm.',scenes:['dz-ww-2','dz-ww-3'],ready:false},
  'dz-bl-2':{alt:'A minister kneels and pleads before Dong Zhuo, who turns his back.',ready:false},
  'dz-ch-3':{alt:'Cao Hong pushes the reins of his horse into the hands of the wounded Cao Cao at night.',ready:false},
  'dz-js-3':{alt:'Sun Jian raises his hand to swear before Yuan Shao, while a cloth bundle shows inside his robe.',ready:false},
  'dz-dc-2':{alt:'Old Wang Yun kneels before Diaochan in a moonlit garden.',scenes:['dz-dc-2','dz-dc-3'],ready:false},
  'dz-dc-4':{alt:'Diaochan pours wine for Dong Zhuo and looks back over her shoulder. Wang Yun watches from behind a screen.',ready:false},
  'dz-dc-6':{alt:'Dong Zhuo hurls a halberd at Lu Bu, who runs across a garden bridge.',ready:false},
  'dz-kd-2':{alt:'Wang Yun leans close to Lu Bu over a lamp. Lu Bu’s fist is clenched on the table.',scenes:['dz-kd-2','dz-kd-3'],ready:false},
  'dz-kd-5':{alt:'Children sing in a ring in the moonlight while Dong Zhuo listens from his carriage window.',ready:false},
  'dz-wy-5':{alt:'Lu Bu leans from his horse with his hand out at a palace gate. Wang Yun stands still and shakes his head.',scenes:['dz-wy-5','dz-wy-6'],ready:false},
  'dz-wy-11':{alt:'A lone man kneels in an empty market at dawn beside a body covered with a cloth.',ready:false},
  // Cao Cao’s Revenge
  'cc-fa-5':{alt:'Cao Cao collapses in grief on the floor of a hall as his officers rush to hold him.',ready:false},
  'cc-xz-2':{alt:'Chen Gong pleads with Cao Cao, who sits in white mourning clothes with his hand on his sword.',scenes:['cc-xz-2','cc-xz-3'],ready:false},
  'cc-bh-3':{alt:'Taishi Ci kneels on one knee before Kong Rong and points toward the city gate.',ready:false},
  'cc-lx-8':{alt:'Cao Cao stands with a crumpled letter in his fist while the messenger cowers.',ready:false},
  'cc-lb-1':{alt:'Chen Gong whispers to Zhang Miao, who looks down at a map on the table.',ready:false},
  'cc-lb-9':{alt:'A rider falls to his knees before Cao Cao outside a besieged town. Cao Cao turns pale.',ready:false},
  'cc-of-1':{alt:'Old Tao Qian leads Liu Bei by the arm to the highest seat in a hall. Liu Bei holds back.',scenes:['cc-of-1','cc-of-2'],ready:false},
  'cc-of-3':{alt:'Zhang Fei spreads his arms in disbelief at Liu Bei, who sits with folded hands. Kong Rong laughs beside them.',scenes:['cc-of-3','cc-of-4'],ready:false},
  'cc-pb-10':{alt:'Cao Cao, black with soot and bandaged, throws back his head and laughs before his kneeling generals.',ready:false},
  'cc-pd-4':{alt:'Cheng Yu, very tall, faces the tired Cao Cao over a letter on a low table.',scenes:['cc-pd-4','cc-pd-5'],ready:false},
  'cc-tq-3':{alt:'A crowd of townspeople kneels in tears around Liu Bei at the door of a house.',ready:false},
  'cc-tq-5':{alt:'Cao Cao grips his helmet, ready to march. Xun Yu stands in his way and points at a map.',scenes:['cc-tq-5','cc-tq-6'],ready:false},
  'cc-xc-6':{alt:'Cao Cao unties the ropes on a giant prisoner with his own hands.',ready:false},
  'cc-wl-5':{alt:'Zhang Fei draws his sword at Lu Bu across a banquet table. Liu Bei holds him back.',ready:false},
  // Guandu
  'guandu-court-2':{alt:'Yuan Shao listens as two advisers argue over a map in his hall.',scenes:['guandu-court-2','guandu-court-3'],ready:false},
  'guandu-north-3':{alt:'Tian Feng pleads with Yuan Shao, who looks past him at an army drawn up below the terrace.',scenes:['guandu-north-3','guandu-north-4'],ready:false},
  'guandu-return-2':{alt:'Guan Yu and Zhang Liao sit together over wine at night in an army camp.',ready:false},
  'guandu-return-5':{alt:'Guan Yu and Liu Bei grip each other’s arms in tears outside a tent.',ready:false},
  'guandu-m3-5':{alt:'Cao Cao reads a letter by lamplight over an almost empty grain bowl.',ready:false},
  'guandu-m5-2':{alt:'Ju Shou stands with bound hands and a raised head before Cao Cao, who holds out a cut rope.',ready:false},
};
const folders:Record<string,string>={yt:'yellow-turbans',dz:'dong-zhuo',cc:'cao-cao-revenge'};
export const srcOf=(id:string)=>id.startsWith('guandu-')?'/assets/guandu/'+id+'.png':'/assets/'+folders[id.slice(0,2)]+'/'+id.slice(3)+'.png';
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

// Pictures for the chapters told from a dossier. Prompts and rules: docs/illustrations.md.
// To add one, save the PNG at the path `srcOf` gives and set `ready` to true. Nothing else is needed.
interface Painting {
  /** Says what the picture shows, for people who cannot see it. */
  alt:string;
  /** True once the file is in place. Until then the app shows the map or a plain title card. */
  ready:boolean;
}
/** One for each section, by moment ID. It appears on the title card, in the section bar and in the overview. */
export const sectionPaintings:Record<string,Painting>={
  // Yellow Turbans
  'yt-zj':{alt:'Zhang Jue hands a bowl of charmed water to a sick farmer while a crowd kneels around him.',ready:false},
  'yt-pl':{alt:'Tang Zhou kneels before court officials at night and hands over the rebels’ secret letter.',ready:false},
  'yt-ri':{alt:'Zhang Jue raises his staff before a sea of rebels in yellow headscarves.',ready:false},
  'yt-pg':{alt:'Liu Bei, Guan Yu and Zhang Fei kneel together in a blossoming peach garden and swear their oath.',ready:false},
  'yt-cs':{alt:'Huangfu Song rides out of a gate at night as fire races through the rebel camp.',ready:false},
  'yt-lz':{alt:'Lu Zhi sits locked in a prison cart while Liu Bei and his brothers look on.',ready:false},
  'yt-dz':{alt:'Dong Zhuo turns away coldly from Liu Bei, Guan Yu and Zhang Fei, who have just saved him.',ready:false},
  'yt-gz':{alt:'Huangfu Song’s cavalry bursts into the rebel camp at dawn.',ready:false},
  'yt-wn':{alt:'Sun Jian climbs alone onto the wall of Wan, sword in hand.',ready:false},
  'yt-ht':{alt:'Huangfu Song turns away as Yan Zhong urges him to take the empire.',ready:false},
  'yt-in':{alt:'Zhang Fei whips an inspector tied to a post while Liu Bei runs up to stop him.',ready:false},
  'yt-su':{alt:'He Jin and Yuan Shao stand armed before the dead emperor’s coffin.',ready:false},
  // Dong Zhuo
  'dz-hj':{alt:'He Jin walks alone through a palace gate where armed eunuchs wait in the shadows.',ready:false},
  'dz-px':{alt:'The boy Liu Xie faces Dong Zhuo, who towers over him on horseback.',ready:false},
  'dz-lb':{alt:'Lu Bu admires the horse Red Hare as Li Su holds out gold and jewels.',ready:false},
  'dz-ys':{alt:'Yuan Shao and Dong Zhuo face each other with drawn swords across a banquet hall.',ready:false},
  'dz-kn':{alt:'Cao Cao kneels and offers Dong Zhuo a short jeweled blade as a gift.',ready:false},
  'dz-lu':{alt:'Cao Cao and Chen Gong stand frozen in a farm kitchen beside a tied pig.',ready:false},
  'dz-ld':{alt:'Yuan Shao stands on an altar with a raised wine bowl before the assembled lords.',ready:false},
  'dz-sj':{alt:'Sun Jian flees through burning tents at night in his bright red headcloth.',ready:false},
  'dz-ww':{alt:'Guan Yu returns to the lords’ tent, where his cup of wine still steams.',ready:false},
  'dz-hl':{alt:'Liu Bei, Guan Yu and Zhang Fei circle Lu Bu on horseback below Hulao Pass.',ready:false},
  'dz-bl':{alt:'Crowds are driven out of Luoyang as the city burns behind them.',ready:false},
  'dz-ch':{alt:'Cao Hong wades a moonlit river with the wounded Cao Cao on his back.',ready:false},
  'dz-sl':{alt:'Sun Jian kneels weeping in the ruins of the imperial temple.',ready:false},
  'dz-js':{alt:'Sun Jian lifts a jade seal that glows in the light of torches beside a palace well.',ready:false},
  'dz-dc':{alt:'Diaochan turns away in tears from Lu Bu in a garden pavilion.',ready:false},
  'dz-kd':{alt:'Lu Bu levels his halberd at Dong Zhuo, who has fallen from his carriage at the palace gate.',ready:false},
  'dz-wy':{alt:'Wang Yun stands on a gate tower beside the boy emperor above a besieging army.',ready:false},
};
/** Scenes that happen indoors, by scene ID with the chapter prefix. The picture covers the map. */
export const scenePaintings:Record<string,Painting>={
  'dz-kn-1':{alt:'Cao Cao laughs while Wang Yun and the ministers weep at a banquet.',ready:false},
  'dz-kn-2':{alt:'Wang Yun hands Cao Cao a short jeweled blade.',ready:false},
  'dz-kn-3':{alt:'Cao Cao draws the blade behind Dong Zhuo, who lies facing the wall.',ready:false},
  'dz-kn-4':{alt:'Dong Zhuo sees Cao Cao’s raised blade in a bronze mirror and turns on him.',ready:false},
};
export const srcOf=(id:string)=>'/assets/'+(id.startsWith('yt-')?'yellow-turbans':'dong-zhuo')+'/'+id.slice(3)+'.png';
const pick=(list:Record<string,Painting>)=>(id:string)=>list[id]?.ready?{src:srcOf(id),alt:list[id].alt}:undefined;
export const sectionPainting=pick(sectionPaintings), scenePainting=pick(scenePaintings);

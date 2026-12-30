import {campOf,dongZhuoShots,personName,shotIndex} from './dongZhuoScenes';
import type {FactionId} from '../types/atlas';
import type {Figure} from './filmCast';

// How each person is introduced on screen. Roles say what the viewer needs in order to follow the scene.
type Role=[en:string,zh:string];
const roles:Record<string,Role>={
  'he-jin':['General, the empress’s brother','大將軍，太后之兄'],
  'cao-cao':['Young officer at court','朝中青年校尉'],
  'yuan-shao':['Officer from a great family','世家出身的校尉'],
  'dong-zhuo':['Frontier warlord','西涼軍閥'],
  'zheng-tai':['Court official','朝中侍御史'],
  'zhang-rang':['Chief of the palace eunuchs','十常侍之首'],
  'liu-bian':['Emperor of Han, a boy','漢少帝'],
  'liu-xie':['The emperor’s brother, aged nine','陳留王，年九歲'],
  'min-gong':['Officer searching for the boys','尋駕的官員'],
  'lu-bu':['Ding Yuan’s adopted son','丁原義子'],
  'ding-yuan':['Inspector of Bing Province','并州刺史'],
  'li-su':['Dong Zhuo’s officer, from Lu Bu’s hometown','董卓部將，呂布同鄉'],
  'li-ru':['Adviser to Dong Zhuo','董卓謀士'],
  'yuan-wei':['Yuan Shao’s uncle','袁紹叔父，太傅'],
  'wang-yun':['Minister loyal to Han','忠漢的司徒'],
  'chen-gong':['Magistrate of Zhongmou','中牟縣令'],
  'lu-boshe':['Sworn brother of Cao Cao’s father','曹操之父的義兄弟'],
  'lu-household':['Cao Cao’s hosts','收留曹操的一家人'],
  'yuan-shu':['Lord in charge of the grain','總督糧草的諸侯'],
  'yuan-shu-adviser':['Adviser to Yuan Shu','袁術謀士'],
  'liu-dai':['Lord of the coalition','討董諸侯'],'zhang-miao':['Lord of the coalition','討董諸侯'],
  'wang-kuang':['Lord of the coalition','討董諸侯'],'kong-rong':['Lord of the coalition','討董諸侯'],
  'zhang-yang':['Lord of the coalition','討董諸侯'],'gongsun-zan':['Lord of the coalition','討董諸侯'],
  'sun-jian':['Governor of Changsha','長沙太守'],
  'zu-mao':['Officer under Sun Jian','孫堅部將'],'cheng-pu':['Officer under Sun Jian','孫堅部將'],
  'hua-xiong':['Dong Zhuo’s champion','董卓驍將'],'hu-zhen':['General under Dong Zhuo','董卓部將'],
  'yu-she':['Champion of the lords','諸侯部將'],'pan-feng':['Champion of the lords','諸侯部將'],
  'liu-bei':['A magistrate with no army','平原縣令'],
  'guan-yu':['Mounted archer under Liu Bei','劉備麾下馬弓手'],
  'zhang-fei':['Foot archer under Liu Bei','劉備麾下步弓手'],
  'yang-biao':['Minister of Han','漢司徒'],
  'li-jue':['General under Dong Zhuo','董卓部將'],'guo-si':['General under Dong Zhuo','董卓部將'],
  'xu-rong':['General under Dong Zhuo','董卓部將'],
  'cao-hong':['Cao Cao’s cousin','曹操堂弟'],'xiahou-dun':['Cao Cao’s kinsman','曹操族兄弟'],
  'liu-biao':['Governor of Jing Province','荊州刺史'],'lu-gong':['Officer under Liu Biao','劉表部將'],
  'huang-zu':['Officer under Liu Biao','劉表部將'],
  'diaochan':['Singer raised by Wang Yun','王允府中歌伎'],
  'jia-xu':['Adviser to Li Jue','李傕謀士'],'zhao-jian':['Once served Wang Yun','王允故吏'],
};
// Roles that change, from the named shot onward.
const changes:[from:string,person:string,role:Role][]=[
  ['lb-1','dong-zhuo',['Master of the capital','把持京師']],
  ['lb-5','lu-bu',['Dong Zhuo’s adopted son','董卓義子']],
  ['ys-4','liu-bian',['Deposed emperor','被廢的少帝']],
  ['ys-4','liu-xie',['Emperor Xian of Han','漢獻帝']],
  ['kn-1','cao-cao',['Trusted by Dong Zhuo','得董卓信任']],
  ['kn-5','cao-cao',['Fugitive','逃亡中']],
  ['lu-2','chen-gong',['Cao Cao’s companion','棄官隨曹操']],
  ['ld-1','cao-cao',['Lord of the coalition','討董諸侯']],
  ['ld-1','yuan-shao',['Leader of the coalition','討董盟主']],
  ['sl-1','yuan-shu',['Controls Sun Jian’s grain','掌孫堅糧草']],
  ['hl-3','zhang-fei',['Sworn brother of Liu Bei','劉備義弟']],
  ['hl-3','guan-yu',['Sworn brother of Liu Bei','劉備義弟']],
  ['hl-5','liu-bei',['Eldest of the three brothers','桃園三兄弟之長']],
  ['js-3','yuan-shao',['Lord who wants the seal','欲得玉璽的諸侯']],
  ['kd-3','lu-bu',['Turning on Dong Zhuo','與董卓反目']],
  ['kd-4','li-su',['In Wang Yun’s plot','參與王允之謀']],
  ['kd-8','wang-yun',['Head of the court','執掌朝政']],
  ['wy-1','li-jue',['Dong Zhuo’s old general','董卓舊部']],
  ['wy-1','guo-si',['Dong Zhuo’s old general','董卓舊部']],
  ['wy-1','lu-bu',['Defends Chang’an','守衛長安']],
  ['wy-11','wang-yun',['Killed by Li Jue','為李傕所殺']],
];
const houses:Record<string,'wei'|'shu'|'wu'>={
  'cao-cao':'wei','cao-hong':'wei','xiahou-dun':'wei','liu-bei':'shu','guan-yu':'shu','zhang-fei':'shu','sun-jian':'wu','zu-mao':'wu','cheng-pu':'wu',
};
const idOf=new Map(Object.keys(roles).map(id=>[personName(id).en,id]));

export function dongZhuoFigure(name:string,index:number):Figure {
  const id=idOf.get(name);
  if(!id)throw new Error('no role written for '+name);
  const [role,roleZh]=changes.reduce<Role>((now,[from,who,next])=>who===id&&index>=shotIndex(from)?next:now,roles[id]);
  const factionId:FactionId=houses[id]??'han';
  const camp=campOf({commanders:[id],factionId},index);
  const side=camp==='yuan'?'han':camp??(houses[id]??'lord');
  return {name,role,zh:personName(id).zh,roleZh,side};
}

// Shots whose pair is not simply the acting person and the first other name in the caption.
const pairs:Record<string,string>={
  'hj-5':'yuan-shao dong-zhuo','lb-2':'lu-bu dong-zhuo','ys-3':'yuan-shao yuan-wei','ys-4':'dong-zhuo liu-xie','kn-2':'cao-cao wang-yun','kn-3':'cao-cao dong-zhuo',
  'kn-5':'cao-cao dong-zhuo','lu-1':'chen-gong cao-cao','lu-2':'chen-gong cao-cao','lu-4':'cao-cao lu-household','ld-1':'cao-cao yuan-shao',
  'sj-4':'zu-mao hua-xiong','ww-4':'guan-yu hua-xiong','ww-6':'zhang-fei yuan-shu','hl-1':'lu-bu wang-kuang','hl-3':'zhang-fei lu-bu',
  'hl-4':'guan-yu lu-bu','bl-4':'dong-zhuo lu-bu','sl-1':'sun-jian lu-bu','sl-3':'sun-jian li-jue','dc-1':'lu-bu dong-zhuo',
  'dc-3':'diaochan wang-yun','dc-5':'diaochan lu-bu','kd-1':'dong-zhuo diaochan','kd-4':'li-su dong-zhuo','kd-8':'wang-yun li-jue',
  'wy-4':'li-jue lu-bu','wy-6':'wang-yun lu-bu','wy-7':'lu-bu wang-yun','wy-8':'li-jue liu-xie','wy-9':'wang-yun liu-xie','wy-10':'wang-yun li-jue','wy-11':'zhao-jian wang-yun',
};
export function dongZhuoCast(index:number):Figure[] {
  const {shot}=dongZhuoShots[index];
  if(shot.introduces)return shot.introduces.map(id=>dongZhuoFigure(personName(id).en,index));
  const {en}=shot.caption;
  const mentioned=[...idOf].filter(([name,id])=>id!==shot.focus&&en.includes(name)).sort(([a],[b])=>en.indexOf(a)-en.indexOf(b));
  const other=shot.kills?.find(k=>k.killer===shot.focus)?.victim??mentioned[0]?.[1];
  const ids=pairs[shot.id]?.split(' ')??(other?[shot.focus,other]:[shot.focus]);
  return ids.map(id=>dongZhuoFigure(personName(id).en,index));
}

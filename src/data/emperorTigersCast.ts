import {campOf,emperorTigersShots,personName,shotIndex} from './emperorTigersScenes';
import {buildCast,type Role} from './dossierCast';

// How each person is introduced on screen. Roles say what the viewer needs in order to follow the scene.
const roles:Record<string,Role>={
  'liu-xie':['A prisoner on the throne','受制於人的天子'],'li-jue':['Dong Zhuo’s old general','董卓舊部'],'guo-si':['Dong Zhuo’s old general','董卓舊部'],
  'yang-biao':['Minister of the Han','漢朝太尉'],'jia-xu':['Adviser to Li Jue','李傕謀士'],'zhang-ji':['Third of Dong Zhuo’s generals','董卓舊部'],
  'yang-feng':['General guarding the emperor','護駕將領'],'xu-huang':['Officer under Yang Feng','楊奉部將'],'dong-cheng':['The emperor’s kinsman','國戚'],
  'empress-fu':['Emperor Xian’s wife','漢獻帝皇后'],'li-yue':['White Wave bandit chief','白波軍首領'],'han-xian':['White Wave bandit chief','白波軍首領'],
  'cao-cao':['Governor of Yan','兗州牧'],'xun-yu':['Adviser to Cao Cao','曹操謀士'],'xiahou-dun':['Cao Cao’s cousin and general','曹操族兄弟，大將'],
  'xu-chu':['Champion under Cao Cao','曹操部下猛將'],'dong-zhao':['Official at court','朝臣'],'man-chong':['Officer under Cao Cao','曹操從事'],'guo-jia':['Adviser to Cao Cao','曹操謀士'],
  'dian-wei':['Captain of Cao Cao’s guard','曹操親衛都尉'],'cao-ang':['Cao Cao’s eldest son','曹操長子'],'yu-jin':['General under Cao Cao','曹操部將'],'wang-hou':['Grain officer under Cao Cao','曹操軍中倉官'],
  'liu-bei':['Governor of Xu','徐州牧'],'guan-yu':['Sworn brother of Liu Bei','劉備義弟'],'zhang-fei':['Sworn brother of Liu Bei','劉備義弟'],
  'lu-bu':['Guest of Liu Bei','劉備收留的客將'],'chen-gong':['Adviser to Lu Bu','呂布謀士'],'zhang-liao':['General under Lu Bu','呂布部將'],
  'cao-bao':['Officer in Xiapi, Lu Bu’s father-in-law','下邳守將，呂布岳父'],'chen-gui':['Old noble in Xiapi','下邳名士'],'chen-deng':['Serves Lu Bu, spies for Cao Cao','呂布部下，暗通曹操'],
  'lu-daughter':['Lu Bu’s daughter','呂布之女'],
  'yuan-shu':['Lord of the south, at Shouchun','淮南霸主，坐鎮壽春'],'ji-ling':['General under Yuan Shu','袁術大將'],'zhang-xun':['General under Yuan Shu','袁術大將'],
  'qiao-rui':['General under Yuan Shu','袁術大將'],'li-feng':['Holds Shouchun for Yuan Shu','袁術部將，守壽春'],
  'sun-ce':['Sun Jian’s eldest son','孫堅長子'],'zhou-yu':['Sun Ce’s closest friend','孫策摯友'],'sun-quan':['Sun Ce’s younger brother','孫策之弟'],'zhou-tai':['Officer under Sun Ce','孫策部將'],
  'liu-yao':['Governor of Yang Province','揚州刺史'],'taishi-ci':['Officer under Liu Yao','劉繇部將'],'xue-li':['Holds Moling for Liu Yao','劉繇部將，守秣陵'],
  'yan-baihu':['Strongman in Wu','吳郡豪強'],'wang-lang':['Governor of Kuaiji','會稽太守'],'hua-tuo':['Famous doctor','神醫'],
  'zhang-xiu':['Holds the city of Wan','宛城守將'],'lady-zou':['Zhang Ji’s widow','張濟遺孀'],
};
// Roles that change, from the named shot onward.
const changes:[from:string,person:string,role:Role][]=[
  ['te-3','liu-xie',['Emperor under Cao Cao’s guard','曹操護衛下的天子']],
  ['te-3','li-jue',['Hunting the emperor again','再度追擊天子']],
  ['xh-6','xu-huang',['New officer under Cao Cao','曹操新得部將']],
  ['xh-7','cao-cao',['Commands in the emperor’s name','奉天子以令諸侯']],
  ['dr-6','lu-bu',['Seizing Xu Province','奪取徐州']],
  ['lm-1','liu-bei',['Has lost Xu Province','失去徐州']],
  ['lm-5','lu-bu',['Master of Xu Province','徐州之主']],
  ['lm-5','liu-bei',['Lu Bu’s guest at Xiaopei','寄居小沛']],
  ['lc-2','sun-ce',['The Little Conqueror','小霸王']],
  ['lc-7','taishi-ci',['New officer under Sun Ce','孫策新得部將']],
  ['se-7','sun-ce',['Master of the southeast','江東之主']],
  ['br-7','liu-bei',['Fugitive at Xuchang','投奔許都']],
  ['who-zhang-xiu','jia-xu',['Adviser to Zhang Xiu','張繡謀士']],
  ['ys-1','yuan-shu',['Calls himself emperor','僭號稱帝']],
  ['ys-3','yang-feng',['Now serves Yuan Shu','投奔袁術']],['ys-3','han-xian',['Now serves Yuan Shu','投奔袁術']],
  ['ys-5','yang-feng',['Turned on Yuan Shu','倒戈反袁術']],['ys-5','han-xian',['Turned on Yuan Shu','倒戈反袁術']],
  ['ys-7','liu-bei',['Governor of Yu, at Xiaopei','豫州牧，屯小沛']],
];
const wei='cao-cao xun-yu xiahou-dun xu-chu dong-zhao man-chong guo-jia dian-wei cao-ang yu-jin wang-hou'.split(' ');
const shu='liu-bei guan-yu zhang-fei'.split(' ');
const wu='sun-ce zhou-yu sun-quan zhou-tai'.split(' ');
const houses:Record<string,'wei'|'shu'|'wu'>=Object.fromEntries([...wei.map(p=>[p,'wei'] as const),...shu.map(p=>[p,'shu'] as const),...wu.map(p=>[p,'wu'] as const)]);

// Shots whose pair is not simply the acting person and the first other name in the caption.
const pairs:Record<string,string>={
  'gq-1':'li-jue guo-si','gq-2':'yang-biao guo-si','gq-4':'li-jue liu-xie','gq-5':'yang-biao guo-si','gq-7':'zhang-ji li-jue',
  'fl-3':'xu-huang guo-si','fl-4':'xu-huang guo-si','fl-5':'li-jue guo-si','fl-6':'li-jue yang-feng','fl-7':'dong-cheng li-yue',
  'rv-1':'liu-xie empress-fu','rv-3':'liu-xie dong-cheng','rc-4':'dong-cheng liu-xie',
  'te-2':'cao-cao xiahou-dun','te-6':'cao-cao liu-xie','xh-1':'xu-huang yang-feng','xh-2':'xu-huang xu-chu','xh-3':'cao-cao xu-huang','xh-4':'man-chong xu-huang','xh-6':'cao-cao yang-feng','xh-7':'cao-cao liu-xie',
  'tt-1':'liu-bei lu-bu','tt-2':'xun-yu cao-cao','dr-1':'xun-yu cao-cao','dr-2':'zhang-fei liu-bei','dr-3':'guan-yu ji-ling','dr-6':'lu-bu zhang-fei',
  'lm-1':'liu-bei zhang-fei','lm-4':'liu-bei','sc-1':'sun-ce','sc-2':'sun-ce yuan-shu','sc-4':'sun-ce liu-yao','st-1':'taishi-ci liu-yao','st-7':'zhou-yu sun-ce','lc-1':'zhou-yu liu-yao','lc-3':'sun-ce liu-yao',
  'se-1':'sun-ce','fl-1':'liu-xie','se-8':'taishi-ci','ys-8':'yang-feng han-xian','se-5':'zhou-tai sun-quan','ha-3':'lu-bu ji-ling','ha-5':'lu-bu ji-ling','br-1':'yuan-shu lu-bu','br-2':'chen-gui lu-bu','br-3':'zhang-liao lu-daughter','br-6':'liu-bei lu-bu',
  'wc-1':'cao-cao lady-zou','wc-3':'zhang-xiu dian-wei','wc-6':'dian-wei','wc-7':'cao-ang cao-cao','wc-8':'yu-jin','wc-9':'cao-cao',
  'ys-1':'yuan-shu','ys-2':'sun-ce yuan-shu','ys-4':'chen-deng yang-feng','ys-5':'lu-bu yang-feng','ys-7':'guan-yu yuan-shu','sh-1':'cao-cao yuan-shu','sh-6':'cao-cao','sh-7':'cao-cao liu-bei',
};
// Everyone standing together in the scene, shown side by side.
const together:Record<string,string>={
  'lm-3':'liu-bei guan-yu zhang-fei',
  'lm-5':'liu-bei guan-yu zhang-fei',
  'br-6':'liu-bei guan-yu zhang-fei',
  'ha-3':'lu-bu liu-bei ji-ling',
  'ha-4':'lu-bu liu-bei ji-ling',
  'ha-6':'lu-bu liu-bei ji-ling',
  'sh-7':'cao-cao liu-bei lu-bu',
};
export const {figure:emperorTigersFigure,cast:emperorTigersCast,group:emperorTigersGroup}=buildCast(emperorTigersShots,{personName,shotIndex,campOf,roles,changes,houses,pairs,together});

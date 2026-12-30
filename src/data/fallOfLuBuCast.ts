import {campOf,fallOfLuBuShots,personName,shotIndex} from './fallOfLuBuScenes';
import {buildCast,type Role} from './dossierCast';

// How each person is introduced on screen. Roles say what the viewer needs in order to follow the scene.
const roles:Record<string,Role>={
  'cao-cao':['Rules in the emperor’s name','奉天子以令諸侯'],'xun-yu':['Adviser to Cao Cao','曹操謀士'],'xun-you':['Adviser to Cao Cao','曹操謀士'],'guo-jia':['Adviser to Cao Cao','曹操謀士'],'cheng-yu':['Adviser to Cao Cao','曹操謀士'],
  'xiahou-dun':['Cao Cao’s cousin and general','曹操族弟，大將'],'xiahou-yuan':['General under Cao Cao','曹操部將'],'cao-ren':['Cao Cao’s cousin and general','曹操族弟，大將'],
  'xu-chu':['Captain of Cao Cao’s guard','曹操親衛猛將'],'xu-huang':['General under Cao Cao','曹操部將'],'che-zhou':['Cao Cao’s governor of Xu Province','曹操所派徐州刺史'],
  'liu-dai':['General under Cao Cao','曹操部將'],'wang-zhong':['General under Cao Cao','曹操部將'],
  'liu-bei':['Holds Xiaopei beside Lu Bu','屯兵小沛'],'guan-yu':['Sworn brother of Liu Bei','劉備義弟'],'zhang-fei':['Sworn brother of Liu Bei','劉備義弟'],
  'sun-qian':['Serves Liu Bei','劉備幕僚'],'mi-zhu':['Liu Bei’s brother-in-law','劉備妻兄'],'lady-gan':['Wife of Liu Bei','劉備夫人'],'lady-mi':['Wife of Liu Bei','劉備夫人'],
  'lu-bu':['Master of Xu Province','徐州之主'],'chen-gong':['Adviser to Lu Bu','呂布謀士'],'zhang-liao':['General under Lu Bu','呂布部將'],'gao-shun':['Lu Bu’s best commander','呂布麾下名將'],
  'cao-xing':['Officer under Lu Bu','呂布部將'],'hou-cheng':['Officer under Lu Bu','呂布部將'],'song-xian':['Officer under Lu Bu','呂布部將'],'wei-xu':['Officer under Lu Bu','呂布部將'],
  'lady-yan':['Lu Bu’s wife','呂布之妻'],'diaochan':['Lu Bu killed Dong Zhuo for her','呂布之妾'],'lu-daughter':['Lu Bu’s daughter','呂布之女'],
  'chen-gui':['Chen Deng’s father','陳登之父'],'chen-deng':['Serves Lu Bu, spies for Cao Cao','呂布部下，暗通曹操'],'zang-ba':['Chief of the coast of Xu','徐州沿海首領'],
  'zhang-xiu':['Killed Cao Cao’s son, holds Rang','據守穰城，曾殺曹操之子'],'jia-xu':['Adviser to Zhang Xiu','張繡謀士'],'liu-biao':['Governor of Jing Province','荊州牧'],
  'liu-xie':['The emperor, in Cao Cao’s power','受制於曹操的天子'],'empress-fu':['Emperor Xian’s wife','漢獻帝皇后'],'consort-dong':['Consort of Emperor Xian','漢獻帝貴妃'],
  'dong-cheng':['The emperor’s father-in-law','國舅'],'ma-teng':['Warlord from the west','西涼太守'],'ji-ping':['Palace doctor','太醫'],
  'mi-heng':['Brilliant, rude young scholar','狂傲名士'],'kong-rong':['Famous scholar at court','朝中名士'],
  'huang-zu':['Rough general under Liu Biao','劉表部將，性情暴躁'],
  'yuan-shao':['Lord of the north','河北霸主'],'tian-feng':['Adviser to Yuan Shao','袁紹謀士'],'chen-lin':['Writes for Yuan Shao','袁紹書記'],'yuan-tan':['Yuan Shao’s eldest son','袁紹長子'],
  'gongsun-zan':['Yuan Shao’s old enemy in the north','袁紹宿敵'],'yuan-shu':['Calls himself emperor','僭號稱帝'],'ji-ling':['General under Yuan Shu','袁術大將'],
  'sun-ce':['Lord of the southeast','江東之主'],'sun-quan':['Sun Ce’s younger brother','孫策之弟'],'zhou-yu':['Sun Ce’s closest friend','孫策摯友'],'cheng-pu':['Old general under Sun Ce','孫策部下老將'],
  'zhang-zhao':['Sun Ce’s chief minister','孫策重臣'],'lady-wu':['Mother of Sun Ce','孫策之母'],'xu-gong':['Former governor of Wu','前吳郡太守'],'yu-ji':['Holy man and healer','道士，人稱神仙'],
};
// Roles that change, from the named shot onward.
const changes:[from:string,person:string,role:Role][]=[
  ['ey-9','xiahou-dun',['Lost an eye to Lu Bu’s archer','中箭失去左眼']],
  ['xp-3','liu-bei',['Has lost Xiaopei','失去小沛']],
  ['cd-6','chen-deng',['Shows his true side','公開歸順曹操']],
  ['cd-4','lu-bu',['Losing Xu Province','連失城池']],
  ['cd-9','lu-bu',['Down to his last city','困守下邳']],
  ['xp-5','liu-bei',['Fights beside Cao Cao','隨曹操東征']],
  ['fl-7','song-xian',['Betrays Lu Bu','背叛呂布']],['fl-7','wei-xu',['Betrays Lu Bu','背叛呂布']],['fl-6','hou-cheng',['Betrays Lu Bu','背叛呂布']],
  ['wg-1','lu-bu',['Cao Cao’s prisoner','曹操階下囚']],['wg-1','chen-gong',['Cao Cao’s prisoner','曹操階下囚']],['wg-1','gao-shun',['Cao Cao’s prisoner','曹操階下囚']],
  ['zl-1','zhang-liao',['Cao Cao’s prisoner','曹操階下囚']],['zl-4','zhang-liao',['Now serves Cao Cao','歸順曹操']],
  ['hu-1','liu-bei',['The emperor’s kinsman','漢室皇叔']],
  ['pw-1','liu-bei',['Has joined the plot','暗中參與密謀']],['cg-2','liu-bei',['Free of Cao Cao','脫離曹操']],
  ['cg-6','yuan-shu',['A starving emperor','窮途末路']],
  ['cz-1','chen-deng',['Adviser to Che Zhou','車冑謀士']],['cz-2','chen-deng',['Secretly helps Liu Bei','暗助劉備']],
  ['cz-5','liu-bei',['Master of Xu Province again','重得徐州']],
  ['pd-6','zhang-xiu',['Joins the man he wronged','歸降曹操']],['pd-6','jia-xu',['Joins Cao Cao','歸順曹操']],
  ['br-5','liu-bei',['Alone and on the run','孤身逃亡']],['br-7','liu-bei',['Guest of Yuan Shao','投靠袁紹']],
  ['tc-1','guan-yu',['Holds Xiapi alone','獨守下邳']],['tc-3','guan-yu',['Trapped on a hill','被困土山']],['tc-8','guan-yu',['Serves the Han, not Cao Cao','降漢不降曹']],
  ['sc-9','sun-quan',['The new lord of the southeast','江東新主']],
];
const wei='cao-cao xun-yu xun-you guo-jia cheng-yu xiahou-dun xiahou-yuan cao-ren xu-chu xu-huang che-zhou liu-dai wang-zhong zhang-liao'.split(' ');
const shu='liu-bei guan-yu zhang-fei sun-qian mi-zhu lady-gan lady-mi'.split(' ');
const wu='sun-ce sun-quan zhou-yu cheng-pu zhang-zhao lady-wu'.split(' ');
const houses:Record<string,'wei'|'shu'|'wu'>=Object.fromEntries([...wei.map(p=>[p,'wei'] as const),...shu.map(p=>[p,'shu'] as const),...wu.map(p=>[p,'wu'] as const)]);

// Shots whose pair is not simply the acting person and the first other name in the caption.
const pairs:Record<string,string>={
  'jx-5':'jia-xu zhang-xiu','ey-2':'chen-gong liu-bei','ey-5':'xiahou-dun gao-shun','xp-1':'lu-bu zhang-fei','cd-2':'chen-deng chen-gong','cd-3':'lu-bu chen-gong','cd-6':'chen-deng lu-bu',
  'cd-8':'guan-yu lu-bu','cd-9':'guan-yu zhang-fei','fl-1':'cao-cao lu-bu','fl-5':'song-xian hou-cheng','fl-7':'song-xian lu-bu','wg-1':'cao-cao lu-bu',
  'wg-3':'chen-gong cao-cao','hu-2':'cao-cao liu-xie','hu-3':'cao-cao liu-xie','hu-4':'guan-yu cao-cao','be-3':'liu-xie dong-cheng','be-4':'cao-cao dong-cheng','pw-2':'liu-bei','pw-4':'cao-cao liu-bei','pw-5':'cao-cao liu-bei','pw-7':'liu-bei cao-cao',
  'cg-1':'liu-bei cao-cao','cg-7':'yuan-shu','cz-1':'cao-cao che-zhou','cz-3':'guan-yu che-zhou','cz-7':'guan-yu wang-zhong',
  'pd-1':'chen-lin cao-cao','pd-2':'cao-cao chen-lin','pd-3':'jia-xu zhang-xiu','pd-4':'zhang-xiu jia-xu','pd-5':'jia-xu zhang-xiu','pd-6':'cao-cao zhang-xiu','mh-3':'cao-cao mi-heng','mh-5':'cao-cao',
  'mh-4':'mi-heng huang-zu','jp-4':'ji-ping cao-cao','jp-6':'liu-xie consort-dong','br-1':'cao-cao liu-bei','br-3':'zhang-fei liu-bei','br-5':'liu-bei','tc-1':'cheng-yu guan-yu','tc-6':'guan-yu zhang-liao','tc-7':'guan-yu zhang-liao','tc-8':'cao-cao zhang-liao',
  'sc-3':'sun-ce','sc-9':'sun-ce sun-quan','sc-12':'zhou-yu sun-quan',
};
// Everyone standing together in the scene, shown side by side.
const together:Record<string,string>={
  'xp-1':'lu-bu guan-yu zhang-fei','cd-9':'guan-yu zhang-fei liu-bei','dt-3':'lu-bu guan-yu zhang-fei','fl-5':'song-xian wei-xu hou-cheng','fl-7':'song-xian wei-xu lu-bu',
  'wg-1':'cao-cao liu-bei lu-bu','wg-7':'cao-cao liu-bei lu-bu','zl-3':'guan-yu liu-bei cao-cao zhang-liao','hu-4':'guan-yu liu-bei cao-cao',
  'cz-7':'guan-yu zhang-fei liu-bei','mh-4':'mi-heng liu-biao huang-zu','sc-10':'sun-ce lady-wu sun-quan',
};
export const {figure:fallOfLuBuFigure,cast:fallOfLuBuCast,group:fallOfLuBuGroup}=buildCast(fallOfLuBuShots,{personName,shotIndex,campOf,roles,changes,houses,pairs,together});

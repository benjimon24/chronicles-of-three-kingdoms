import {buildCast,type Role} from './dossierCast';
import {personName,redCliffsShots,shotIndex} from './redCliffsScenes';

// How each person is introduced on screen. Roles say what the viewer needs in order to follow the scene.
const roles:Record<string,Role>={
  'cao-cao':['Rules in the emperor’s name','挾天子以令諸侯'],'jia-xu':['Adviser to Cao Cao','曹操謀士'],'cheng-yu':['Adviser to Cao Cao','曹操謀士'],
  'cai-mao':['Commands Cao Cao’s navy','曹操水軍都督'],'zhang-yun':['Second in command of the navy','曹操水軍副都督'],'cai-xun':['Brother of Cai Mao','蔡瑁之弟'],
  'cai-zhong':['Spy for Cao Cao','曹操派來的奸細'],'cai-he':['Spy for Cao Cao','曹操派來的奸細'],'jiang-gan':['Went to school with Zhou Yu','周瑜同窗，曹操幕賓'],
  'mao-jie':['Commands Cao Cao’s navy','曹操水軍都督'],'yu-jin':['Commands Cao Cao’s navy','曹操水軍副都督'],'liu-fu':['Governor who rebuilt Hefei','揚州刺史，重建合肥'],
  'jiao-chu':['Officer under Cao Cao','曹操部將'],'zhang-nan':['Officer under Cao Cao','曹操部將'],'wen-ping':['General under Cao Cao','曹操部將'],
  'zhang-liao':['General under Cao Cao','曹操部將'],'xu-huang':['General under Cao Cao','曹操部將'],'zhang-he':['General under Cao Cao','曹操部將'],
  'xu-chu':['Captain of Cao Cao’s guard','曹操親衛猛將'],'ma-yan':['Officer under Cao Cao','曹操部將'],'zhang-yi':['Officer under Cao Cao','曹操部將'],
  'cao-ren':['Cao Cao’s cousin, holds Jiangling','曹操族弟，鎮守江陵'],'xu-shu':['Held by Cao Cao, gives no plans','身在曹營，不獻一計'],
  'liu-bei':['Has one river town left','兵敗，退守夏口'],'guan-yu':['Sworn brother of Liu Bei','劉備義弟'],'zhang-fei':['Sworn brother of Liu Bei','劉備義弟'],
  'zhao-yun':['Officer under Liu Bei','劉備部將'],'zhuge-liang':['Adviser to Liu Bei','劉備軍師'],'pang-tong':['The Young Phoenix','鳳雛先生'],
  'sun-quan':['Lord of the southeast','江東之主'],'lady-wu':['Sun Quan’s aunt','孫權姨母'],'lu-su':['Adviser to Sun Quan','孫權謀士'],
  'zhang-zhao':['Sun Quan’s chief minister','江東文官之首'],'yu-fan':['Scholar at Sun Quan’s court','江東名士'],'lu-ji':['Scholar at Sun Quan’s court','江東名士'],
  'zhuge-jin':['Zhuge Liang’s brother, serves Sun Quan','諸葛亮之兄，孫權謀士'],'zhou-yu':['Commands Sun Quan’s fleet','江東水軍都督'],
  'cheng-pu':['Veteran of the Sun family','孫氏老將'],'huang-gai':['Has served three lords of the Sun family','孫氏三世老將'],'han-dang':['Veteran of the Sun family','孫氏老將'],
  'zhou-tai':['Once saved Sun Quan’s life','曾捨命救孫權'],'gan-ning':['Once a river pirate','昔日錦帆賊'],'lu-meng':['Officer under Zhou Yu','周瑜部將'],
  'xu-sheng':['Officer under Zhou Yu','周瑜部將'],'ding-feng':['Officer under Zhou Yu','周瑜部將'],'kan-ze':['Friend of Huang Gai','黃蓋好友'],
};
// Roles that change, from the named shot onward.
const changes:[from:string,person:string,role:Role][]=[
  ['de-4','zhou-yu',['Commands the war against Cao Cao','江東大都督']],['hg-3','huang-gai',['Offers to be flogged','甘受苦肉計']],['kz-1','huang-gai',['Flogged, and waiting','受刑臥床']],
  ['kz-7','gan-ning',['Pretends to be a traitor','佯裝投曹']],['pt-1','jiang-gan',['Already fooled once','已中一計']],['fi-1','huang-gai',['Sails a fire boat','駕火船詐降']],['fi-9','gan-ning',['Lands behind the fire','登岸劫營']],
  ['pl-2','guan-yu',['Left without orders','未得將令']],['pl-4','guan-yu',['Has staked his head','立下軍令狀']],['la-1','cao-cao',['Running for Jiangling','敗走江陵']],
  ['hr-3','guan-yu',['Owes Cao Cao a debt','欠曹操舊恩']],['hr-5','zhang-liao',['Guan Yu once saved his life','關羽曾救他一命']],['hr-8','guan-yu',['Has come to die','前來請死']],
];
const wei='cao-cao jia-xu cheng-yu cai-mao zhang-yun cai-xun cai-zhong cai-he jiang-gan mao-jie yu-jin liu-fu jiao-chu zhang-nan wen-ping zhang-liao xu-huang zhang-he xu-chu ma-yan zhang-yi cao-ren xu-shu'.split(' ');
const shu='liu-bei guan-yu zhang-fei zhao-yun zhuge-liang'.split(' ');
const wu='sun-quan lady-wu lu-su zhang-zhao yu-fan lu-ji zhuge-jin zhou-yu cheng-pu huang-gai han-dang zhou-tai gan-ning lu-meng xu-sheng ding-feng kan-ze pang-tong'.split(' ');
const houses:Record<string,'wei'|'shu'|'wu'>=Object.fromEntries([...wei.map(p=>[p,'wei'] as const),...shu.map(p=>[p,'shu'] as const),...wu.map(p=>[p,'wu'] as const)]);

// Shots whose pair is not simply the acting person and the first other name in the caption.
const pairs:Record<string,string>={
  'ls-3':'zhang-zhao sun-quan','ls-5':'lu-su sun-quan','ls-6':'sun-quan lu-su','sc-1':'zhuge-liang','sc-2':'zhuge-liang lu-su','sc-3':'zhang-zhao zhuge-liang','sc-4':'zhuge-liang zhang-zhao',
  'sc-5':'zhuge-liang yu-fan','sc-6':'zhuge-liang lu-ji','pq-2':'zhuge-liang sun-quan','pq-3':'zhuge-liang sun-quan','pq-4':'sun-quan zhuge-liang','pq-5':'lu-su zhuge-liang','pq-6':'zhuge-liang sun-quan','pq-7':'zhang-zhao sun-quan',
  'qi-1':'lady-wu sun-quan','qi-3':'zhou-yu lu-su','qi-4':'zhuge-liang zhou-yu','qi-5':'zhuge-liang zhou-yu','qi-6':'zhou-yu zhuge-liang','de-1':'zhou-yu zhang-zhao','de-2':'zhou-yu sun-quan','de-5':'zhou-yu sun-quan','de-6':'sun-quan zhou-yu',
  'de-7':'zhou-yu zhuge-liang','de-8':'zhuge-liang zhuge-jin','gy-1':'liu-bei','gy-2':'zhou-yu','gy-4':'liu-bei zhou-yu','gy-5':'zhuge-liang guan-yu','gy-6':'zhou-yu guan-yu',
  'jg-4':'zhou-yu cai-mao','jg-5':'jiang-gan cao-cao','jg-8':'jiang-gan zhou-yu','ar-2':'zhuge-liang zhou-yu','ar-4':'zhuge-liang lu-su','hg-2':'zhou-yu cai-zhong','who-huang-gai':'huang-gai','hg-3':'huang-gai zhou-yu','hg-6':'huang-gai zhou-yu','hg-7':'zhuge-liang lu-su',
  'kz-2':'kan-ze cao-cao','kz-3':'cao-cao kan-ze','kz-5':'kan-ze cao-cao','kz-6':'cao-cao kan-ze','kz-7':'gan-ning cai-zhong','pt-1':'cao-cao jiang-gan','pt-2':'jiang-gan pang-tong','pt-6':'xu-shu pang-tong','pt-7':'xu-shu pang-tong',
  'po-2':'cao-cao','po-7':'liu-fu cao-cao','po-8':'cao-cao cheng-yu','ew-1':'jiao-chu zhang-nan','ew-3':'zhou-tai zhang-nan','ew-5':'zhuge-liang zhou-yu','ew-6':'zhuge-liang zhou-yu','al-4':'zhou-yu xu-sheng','al-5':'ding-feng xu-sheng','al-7':'lu-su zhou-yu',
  'pl-3':'zhuge-liang guan-yu','pl-4':'guan-yu zhuge-liang','pl-6':'liu-bei zhuge-liang','fi-1':'zhou-yu cai-he','fi-4':'cheng-yu cao-cao','fi-7':'huang-gai zhang-liao','la-2':'cao-cao','la-6':'cao-cao','hr-1':'cheng-yu cao-cao','hr-3':'cao-cao guan-yu','hr-10':'cao-cao',
};
// Everyone standing together in the scene, shown side by side.
const together:Record<string,string>={
  'sc-7':'huang-gai zhuge-liang zhang-zhao','qi-3':'zhou-yu lu-su zhuge-liang','gy-4':'liu-bei guan-yu zhou-yu','jg-4':'zhou-yu cai-mao zhang-yun','jg-9':'cao-cao cai-mao zhang-yun','hg-2':'zhou-yu cai-zhong cai-he',
  'kz-7':'gan-ning kan-ze cai-zhong cai-he','pl-1':'zhuge-liang liu-bei zhao-yun zhang-fei','pl-2':'guan-yu zhuge-liang liu-bei','hr-9':'liu-bei zhang-fei guan-yu zhuge-liang',
};
export const {figure:redCliffsFigure,cast:redCliffsCast,group:redCliffsGroup}=buildCast(redCliffsShots,{personName,shotIndex,campOf:()=>undefined,roles,changes,houses,pairs,together});

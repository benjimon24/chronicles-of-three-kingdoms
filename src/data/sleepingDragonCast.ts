import {buildCast,type Role} from './dossierCast';
import {campOf,personName,shotIndex,sleepingDragonShots} from './sleepingDragonScenes';

// How each person is introduced on screen. Roles say what the viewer needs in order to follow the scene.
const roles:Record<string,Role>={
  'liu-bei':['The emperor’s kinsman, without a home','漢室皇叔，寄人籬下'],'guan-yu':['Sworn brother of Liu Bei','劉備義弟'],'zhang-fei':['Sworn brother of Liu Bei','劉備義弟'],
  'zhao-yun':['Guards Liu Bei','劉備部將'],'sun-qian':['Serves Liu Bei','劉備幕僚'],'mi-zhu':['Liu Bei’s brother-in-law','劉備妻兄'],'mi-fang':['Officer under Liu Bei','劉備部將'],
  'jian-yong':['Liu Bei’s old friend','劉備故友'],'lady-gan':['Wife of Liu Bei, mother of A Dou','劉備夫人，阿斗生母'],'lady-mi':['Wife of Liu Bei','劉備夫人'],
  'xu-shu':['Scholar under a false name','化名單福的謀士'],'xu-mother':['Mother of Xu Shu','徐庶之母'],'zhuge-liang':['The Sleeping Dragon','臥龍先生'],
  'zhuge-jun':['Zhuge Liang’s younger brother','諸葛亮之弟'],'sima-hui':['A hermit, called Water Mirror','隱士，號水鏡先生'],'people':['They follow Liu Bei','追隨劉備的百姓'],
  'cao-cao':['Rules in the emperor’s name','挾天子以令諸侯'],'cheng-yu':['Adviser to Cao Cao','曹操謀士'],'xu-chu':['Captain of Cao Cao’s guard','曹操親衛猛將'],
  'xiahou-dun':['Cao Cao’s cousin and general','曹操族弟，大將'],'cao-ren':['Cao Cao’s cousin and general','曹操族弟，大將'],'cao-hong':['Cao Cao’s cousin and general','曹操族弟，大將'],
  'zhang-he':['General under Cao Cao','曹操部將'],'gao-lan':['General under Cao Cao','曹操部將'],'li-dian':['Officer under Cao Cao','曹操部將'],'yu-jin':['General under Cao Cao','曹操部將'],
  'zhang-liao':['General under Cao Cao','曹操部將'],'lu-kuang':['Officer under Cao Ren','曹仁部將'],'lu-xiang':['Officer under Cao Ren','曹仁部將'],
  'chunyu-dao':['Officer under Cao Ren','曹仁部將'],'xiahou-en':['Carries Cao Cao’s sword','為曹操背劍'],'kong-rong':['Famous scholar at court','朝中名士'],
  'liu-biao':['Governor of Jing Province','荊州牧'],'lady-cai':['Second wife of Liu Biao','劉表後妻'],'cai-mao':['Lady Cai’s brother, commands the army','蔡夫人之弟，掌荊州兵權'],
  'liu-qi':['Liu Biao’s elder son','劉表長子'],'liu-cong':['Liu Biao’s younger son','劉表幼子'],'yi-ji':['Serves Liu Biao, warns Liu Bei','劉表幕僚，暗助劉備'],
  'zhang-yun':['Officer under Cai Mao','蔡瑁同黨'],'kuai-yue':['Adviser to Liu Biao','劉表謀士'],'wen-ping':['General under Liu Biao','劉表大將'],'wei-yan':['Officer in Xiangyang','襄陽部將'],
  'wang-can':['Famous poet, advises Liu Cong','名士，劉琮謀士'],'huang-zu':['Holds Xiakou for Liu Biao','劉表部將，鎮守夏口'],
  'gan-ning':['A pirate with bells on his belt','錦帆賊'],'ling-tong':['Son of Ling Cao, whom Gan Ning shot','凌操之子'],'ling-cao':['Officer under Sun Quan','孫權部將'],
  'sun-quan':['Lord of the southeast','江東之主'],'zhou-yu':['Commands Sun Quan’s forces','孫權大將'],'lu-meng':['General under Sun Quan','孫權部將'],'lu-su':['Adviser to Sun Quan','孫權謀士'],
};
// Roles that change, from the named shot onward.
const changes:[from:string,person:string,role:Role][]=[
  ['zy-7','liu-bei',['Guest of Liu Biao','依附劉表']],
  ['lt-1','xu-shu',['Hides from an old killing','為友報仇，隱姓埋名']],['lt-3','xu-shu',['Adviser to Liu Bei','劉備謀士']],['xm-1','xu-shu',['Tricked away by Cao Cao','被曹操騙離劉備']],
  ['bw-1','xu-shu',['Held by Cao Cao, gives no plans','身在曹營，不獻一計']],
  ['lz-4','zhuge-liang',['Adviser to Liu Bei','劉備軍師']],['gn-2','gan-ning',['Now fights for Sun Quan','歸順孫權']],
  ['lq-4','liu-qi',['Governor of Jiangxia','江夏太守']],['lc-2','liu-cong',['Governor at fourteen','十四歲的荊州之主']],
  ['tx-1','cai-mao',['Commands Cao Cao’s navy','曹操水軍都督']],['tx-1','zhang-yun',['Second in command of the navy','曹操水軍副都督']],
  ['tx-2','wen-ping',['Mourns for his lost lord','為故主落淚']],['tx-3','wen-ping',['Now serves Cao Cao','歸順曹操']],['tx-3','liu-cong',['Has given up everything','獻出荊州']],
  ['cb-2','liu-bei',['Running for his life','兵敗逃亡']],['hf-4','liu-bei',['Safe at Xiakou','退守夏口']],['mi-1','zhao-yun',['Lost Liu Bei’s family in the dark','尋找主母與幼主']],
  ['rd-1','zhao-yun',['Carries Liu Bei’s baby son','懷抱幼主阿斗']],['rd-6','zhao-yun',['Brought A Dou back alive','救回幼主']],
];
const wei='cao-cao cheng-yu xu-chu xiahou-dun cao-ren cao-hong zhang-he gao-lan li-dian yu-jin zhang-liao lu-kuang lu-xiang chunyu-dao xiahou-en cai-mao zhang-yun wen-ping'.split(' ');
const shu='liu-bei guan-yu zhang-fei zhao-yun sun-qian mi-zhu mi-fang jian-yong lady-gan lady-mi xu-shu zhuge-liang people'.split(' ');
const wu='gan-ning ling-tong ling-cao sun-quan zhou-yu lu-meng lu-su'.split(' ');
const houses:Record<string,'wei'|'shu'|'wu'>=Object.fromEntries([...wei.map(p=>[p,'wei'] as const),...shu.map(p=>[p,'shu'] as const),...wu.map(p=>[p,'wu'] as const)]);

// Shots whose pair is not simply the acting person and the first other name in the caption.
const pairs:Record<string,string>={
  'zy-2':'xiahou-dun guan-yu','zy-7':'liu-biao liu-bei','th-1':'liu-bei liu-biao','th-3':'liu-bei liu-biao','th-4':'liu-bei liu-biao','th-5':'yi-ji liu-bei',
  'ts-2':'cai-mao liu-bei','ts-3':'yi-ji liu-bei','ts-5':'liu-bei','wm-2':'sima-hui liu-bei','wm-4':'liu-bei sima-hui',
  'xs-2':'zhao-yun lu-kuang','lt-1':'cheng-yu cao-cao','lt-3':'liu-bei xu-shu','lt-4':'xu-shu liu-bei','xm-2':'xu-shu xu-mother','sn-2':'zhang-fei liu-bei','sn-3':'liu-bei zhuge-jun','sn-4':'liu-bei','sn-5':'zhang-fei liu-bei',
  'lz-2':'zhuge-liang liu-bei','lz-3':'zhuge-liang liu-bei','gn-1':'gan-ning huang-zu','gn-4':'ling-tong gan-ning','lq-1':'liu-bei zhuge-liang','lq-2':'liu-qi zhuge-liang','lq-4':'zhuge-liang liu-qi',
  'bw-1':'xu-shu xiahou-dun','bw-2':'zhang-fei liu-bei','kr-2':'kong-rong','lc-1':'cai-mao liu-qi','lc-2':'liu-cong wang-can','lc-3':'guan-yu liu-bei','lc-4':'liu-bei zhuge-liang',
  'xf-2':'xu-chu liu-bei','xf-3':'cao-ren zhao-yun','xf-4':'guan-yu cao-ren','xf-5':'cao-cao zhuge-liang','pp-1':'xu-shu liu-bei','pp-2':'liu-bei','tx-3':'yu-jin liu-cong',
  'cb-1':'liu-bei jian-yong','cb-3':'liu-bei wen-ping','cb-4':'liu-bei mi-fang','mi-1':'zhao-yun','mi-3':'zhao-yun xiahou-en','rd-3':'zhao-yun cao-hong','rd-4':'cao-cao zhao-yun','rd-5':'zhao-yun zhang-fei',
  'br-3':'cao-cao zhang-fei','hf-2':'guan-yu cao-cao','hf-3':'guan-yu liu-bei','hf-4':'liu-qi liu-bei','se-2':'lu-su zhuge-liang','se-3':'lu-su zhuge-liang','se-4':'zhuge-liang lu-su',
};
// Everyone standing together in the scene, shown side by side.
const together:Record<string,string>={
  'zy-6':'liu-bei guan-yu zhang-fei zhao-yun','th-2':'liu-biao liu-bei lady-cai','sn-5':'zhang-fei liu-bei guan-yu','lz-1':'liu-bei guan-yu zhang-fei zhuge-liang','lz-5':'liu-bei zhuge-liang guan-yu zhang-fei',
  'gn-4':'ling-tong sun-quan gan-ning','bw-2':'zhang-fei liu-bei guan-yu','bw-3':'zhuge-liang guan-yu zhang-fei','bw-6':'guan-yu zhang-fei zhuge-liang',
  'tx-1':'cao-cao cai-mao zhang-yun','se-2':'lu-su liu-bei zhuge-liang',
};
export const {figure:sleepingDragonFigure,cast:sleepingDragonCast,group:sleepingDragonGroup}=buildCast(sleepingDragonShots,{personName,shotIndex,campOf,roles,changes,houses,pairs,together});

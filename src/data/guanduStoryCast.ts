import {campOf,guanduStory,personName,shotIndex} from './guanduStoryScenes';
import {buildCast,type Role} from './dossierCast';

// How each person is introduced in the opening and in Guan Yu's ride.
const roles:Record<string,Role>={
  'yuan-shao':['Lord of the north','河北霸主'],'tian-feng':['Adviser to Yuan Shao','袁紹謀士'],'liu-xie':['The emperor, in Cao Cao’s power','受制於曹操的天子'],
  'cao-cao':['Rules in the emperor’s name','奉天子以令諸侯'],'zhang-liao':['General under Cao Cao, Guan Yu’s friend','曹操部將，關羽好友'],'xu-chu':['Captain of Cao Cao’s guard','曹操親衛猛將'],
  'xiahou-dun':['Cao Cao’s cousin and general','曹操族弟，大將'],'cai-yang':['Wants revenge for his nephew','要為外甥報仇'],
  'yan-liang':['Yuan Shao’s fiercest general','袁紹麾下第一猛將'],'song-xian':['Once served Lu Bu','呂布舊將'],'wei-xu':['Once served Lu Bu','呂布舊將'],
  'xu-huang':['General under Cao Cao','曹操大將'],'cheng-yu':['Adviser to Cao Cao','曹操謀士'],'ju-shou':['Adviser to Yuan Shao','袁紹謀士'],'feng-ji':['Adviser who hates Tian Feng','忌恨田豐的謀士'],'yuan-tan':['Eldest son of Yuan Shao','袁紹長子'],
  'liu-bei':['Guest of Yuan Shao','寄居袁紹帳下'],'guan-yu':['Serves the Han, not Cao Cao','降漢不降曹'],'zhang-fei':['Sworn brother of Guan Yu','關羽義弟'],
  'lady-gan':['Wife of Liu Bei','劉備夫人'],'lady-mi':['Wife of Liu Bei','劉備夫人'],'sun-qian':['Serves Liu Bei','劉備幕僚'],'mi-zhu':['Liu Bei’s brother-in-law','劉備妻兄'],
  'zhou-cang':['Bandit chief, once a Yellow Turban','山寨首領，前黃巾部將'],'zhao-yun':['Fighter without a lord','四海飄零的猛將'],
  'kong-xiu':['Holds Dongling Pass','東嶺關守將'],'han-fu-luoyang':['Governor of Luoyang','洛陽太守'],'meng-tan':['Officer under Han Fu','韓福部將'],
  'bian-xi':['Holds Sishui Pass','汜水關守將'],'pujing':['Monk from Guan Yu’s hometown','關羽同鄉僧人'],'wang-zhi':['Governor of Xingyang','滎陽太守'],
  'hu-ban':['Officer under Wang Zhi','王植部下從事'],'qin-qi':['Holds the river ferry','黃河渡口守將'],
};
// Roles that change, from the named shot onward.
const changes:[from:string,person:string,role:Role][]=[
  ['bl-3','liu-bei',['Yuan Shao’s guest, now under suspicion','袁紹座上客，如今見疑']],['wc-1','liu-bei',['Rides with Wen Chou','隨文醜出戰']],['wc-2','liu-bei',['Yuan Shao’s guest, now under suspicion','袁紹座上客，如今見疑']],
  ['tf-1','yuan-shao',['Beaten at Guandu','官渡敗將']],['tf-1','tian-feng',['Jailed for his advice','因直諫下獄']],
  ['br-1','guan-yu',['On his way back to Liu Bei','千里尋兄']],
  ['gc-1','liu-bei',['Has slipped away to Runan','已往汝南']],
  ['re-2','liu-bei',['Planning his escape','暗中謀劃脫身']],['re-3','liu-bei',['Free of Yuan Shao','脫離袁紹']],['re-3','guan-yu',['Sworn brother of Liu Bei','劉備義弟']],
  ['re-1','zhou-cang',['Carries Guan Yu’s blade','為關羽扛刀']],['re-6','liu-bei',['Commander in Runan','屯兵汝南']],
];
const wei='cao-cao zhang-liao xu-chu xiahou-dun cai-yang kong-xiu han-fu-luoyang meng-tan bian-xi wang-zhi hu-ban qin-qi song-xian wei-xu xu-huang cheng-yu'.split(' ');
const shu='liu-bei guan-yu zhang-fei lady-gan lady-mi sun-qian mi-zhu zhou-cang zhao-yun pujing'.split(' ');
const houses:Record<string,'wei'|'shu'>=Object.fromEntries([...wei.map(p=>[p,'wei'] as const),...shu.map(p=>[p,'shu'] as const)]);
// Shots whose pair is not simply the acting person and the first other name in the caption.
const pairs:Record<string,string>={
  'op-2':'cao-cao','bm-1':'yan-liang song-xian','bm-2':'yan-liang wei-xu','bm-3':'yan-liang xu-huang','bm-4':'cao-cao cheng-yu','bm-5':'cheng-yu cao-cao','bl-1':'guan-yu cao-cao','bl-2':'cao-cao','bl-3':'yuan-shao liu-bei','bl-4':'liu-bei yuan-shao',
  'wc-1':'liu-bei guan-yu','wc-2':'yuan-shao liu-bei','wc-3':'liu-bei yuan-shao','wc-4':'liu-bei','tf-1':'yuan-shao','tf-2':'feng-ji yuan-shao','tf-3':'tian-feng','tf-4':'tian-feng yuan-shao','tf-5':'yuan-shao cao-cao',
  'op-3':'liu-bei yuan-shao','gf-1':'guan-yu cao-cao','gf-2':'guan-yu cao-cao','br-1':'guan-yu zhang-liao','br-3':'guan-yu cao-cao','br-4':'cao-cao xu-chu','fp-1':'kong-xiu guan-yu','fp-9':'qin-qi guan-yu','fp-3':'han-fu-luoyang meng-tan',
  'fp-5':'pujing guan-yu','fp-7':'hu-ban guan-yu','gc-2':'guan-yu xiahou-dun','gc-4':'zhang-fei guan-yu','gc-6':'zhang-fei cai-yang','gc-8':'zhang-fei guan-yu',
  're-1':'guan-yu','re-2':'liu-bei yuan-shao','re-4':'zhao-yun liu-bei','re-6':'liu-bei cao-cao',
};
// Everyone standing together in the scene, shown side by side.
const together:Record<string,string>={'re-5':'liu-bei guan-yu zhang-fei zhao-yun'};
export const {figure:guanduStoryFigure,cast:guanduStoryCast,group:guanduStoryGroup}=buildCast(guanduStory.shots,{personName,shotIndex,campOf,roles,changes,houses,pairs,together});

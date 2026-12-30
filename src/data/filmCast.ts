// Who acts in each shot. The first name leads; the second is the other party.
export type Figure={name:string;role:string;zh:string;roleZh:string;side:'han'|'wei'|'shu'|'wu'|'court'|'dong'|'turban'|'lu'|'tao'|'huai'|'lord'};
const figures:Record<string,Omit<Figure,'name'>>={
  "Emperor Xian":{role:"Han emperor",zh:"漢獻帝",roleZh:"漢天子",side:"court"},
  "Yuan Shao":{role:"Warlord of the north",zh:"袁紹",roleZh:"河北之主",side:"han"},
  "Cao Cao":{role:"Yuan Shao’s rival",zh:"曹操",roleZh:"袁紹勁敵",side:"wei"},
  "Gongsun Zan":{role:"Yuan Shao’s northern rival",zh:"公孫瓚",roleZh:"袁紹宿敵",side:"court"},
  "Tian Feng":{role:"Adviser to Yuan Shao",zh:"田豐",roleZh:"袁紹謀士",side:"han"},
  "Ju Shou":{role:"Adviser to Yuan Shao",zh:"沮授",roleZh:"袁紹謀士",side:"han"},
  "Guo Tu":{role:"Adviser to Yuan Shao",zh:"郭圖",roleZh:"袁紹謀士",side:"han"},
  "Xu You":{role:"Adviser to Yuan Shao",zh:"許攸",roleZh:"袁紹謀士",side:"han"},
  "Yan Liang":{role:"General under Yuan Shao",zh:"顏良",roleZh:"袁紹大將",side:"han"},
  "Wen Chou":{role:"General under Yuan Shao",zh:"文醜",roleZh:"袁紹大將",side:"han"},
  "Chunyu Qiong":{role:"Guards Yuan Shao’s grain",zh:"淳于瓊",roleZh:"袁軍護糧將",side:"han"},
  "Zhang He":{role:"General under Yuan Shao",zh:"張郃",roleZh:"袁紹部將",side:"han"},
  "Gao Lan":{role:"General under Yuan Shao",zh:"高覽",roleZh:"袁紹部將",side:"han"},
  "Liu Yan":{role:"Holds Baima for Cao Cao",zh:"劉延",roleZh:"白馬守將",side:"wei"},
  "Xun You":{role:"Adviser to Cao Cao",zh:"荀攸",roleZh:"曹操謀士",side:"wei"},
  "Xun Yu":{role:"Adviser to Cao Cao, at Xu",zh:"荀彧",roleZh:"曹操謀士，留守許都",side:"wei"},
  "Jia Xu":{role:"Adviser to Cao Cao",zh:"賈詡",roleZh:"曹操謀士",side:"wei"},
  "Cao Hong":{role:"Holds Guandu for Cao Cao",zh:"曹洪",roleZh:"留守官渡",side:"wei"},
  "Zhang Liao":{role:"General under Cao Cao",zh:"張遼",roleZh:"曹操部將",side:"wei"},
  "Guan Yu":{role:"Sworn to Liu Bei",zh:"關羽",roleZh:"劉備部將",side:"shu"},
  "Liu Bei":{role:"Yuan Shao’s ally",zh:"劉備",roleZh:"投奔袁紹",side:"shu"},
};
const cast=[
  "Emperor Xian","Yuan Shao","Yuan Shao,Emperor Xian","Cao Cao,Emperor Xian","Yuan Shao,Cao Cao",
  "Yuan Shao,Gongsun Zan","Yuan Shao,Cao Cao","Tian Feng,Yuan Shao","Yuan Shao","Cao Cao",
  "Liu Bei,Yuan Shao","Cao Cao","Cao Cao,Tian Feng","Yuan Shao,Liu Bei","Liu Bei,Guan Yu",
  "Tian Feng,Yuan Shao","Yan Liang,Yuan Shao","Liu Yan","Xun You,Cao Cao","Cao Cao,Yuan Shao",
  "Cao Cao,Guan Yu","Yan Liang,Cao Cao","Guan Yu,Yan Liang","Guan Yu,Yan Liang","Guan Yu,Yan Liang",
  "Cao Cao,Yuan Shao","Wen Chou,Liu Bei","Cao Cao","Xun You,Cao Cao","Guan Yu,Wen Chou",
  "Cao Cao,Yuan Shao","Guan Yu,Zhang Liao","Guan Yu,Cao Cao","Cao Cao,Guan Yu","Guan Yu,Liu Bei",
  "Ju Shou,Yuan Shao","Yuan Shao,Cao Cao","Yuan Shao,Cao Cao","Yuan Shao,Cao Cao","Cao Cao,Xun Yu",
  "Chunyu Qiong","Ju Shou,Yuan Shao","Xu You","Xu You,Cao Cao","Cao Cao,Xu You",
  "Xun You,Jia Xu","Cao Cao,Cao Hong","Cao Cao","Chunyu Qiong,Cao Cao","Yuan Shao",
  "Zhang He,Yuan Shao","Guo Tu,Yuan Shao","Yuan Shao,Zhang He","Cao Cao,Chunyu Qiong","Zhang He,Gao Lan",
  "Yuan Shao","Ju Shou,Cao Cao","Cao Cao","Cao Cao","Yuan Shao,Cao Cao",
];
// Roles that change during the film, from the given shot index onward.
const changes:[from:number,name:string,change:Partial<Figure>][]=[
  [3,'Cao Cao',{role:'Protector of the emperor',roleZh:'奉迎天子'}],
  [10,'Liu Bei',{role:'Rebel in Xu Province',roleZh:'據徐州反曹'}],
  [14,'Liu Bei',{role:'Refugee with Yuan Shao',roleZh:'投奔袁紹'}],
  [14,'Guan Yu',{role:'Cao Cao’s captive',roleZh:'被曹操所擒'}],
  [20,'Guan Yu',{role:'Captive general in Cao Cao’s army',roleZh:'曹操帳下降將'}],
  [31,'Guan Yu',{role:'Sworn to Liu Bei',roleZh:'心繫劉備'}],
  [32,'Guan Yu',{role:'Returning to Liu Bei',roleZh:'重返劉備麾下'}],
  [15,'Tian Feng',{role:'Jailed for his advice',roleZh:'因直諫下獄'}],
  [43,'Xu You',{role:'Defector from Yuan Shao',roleZh:'背袁投曹'}],
  [54,'Zhang He',{role:'Changing sides',roleZh:'臨陣歸曹'}],
  [54,'Gao Lan',{role:'Changing sides',roleZh:'臨陣歸曹'}],
];
export function castOf(index:number):Figure[] {
  return cast[index].split(',').map(name=>figureAt(name,index));
}
export function figureAt(name:string,index:number):Figure {
  return changes.reduce<Figure>(
    (f,[from,who,change])=>who===name&&index>=from?{...f,...change}:f,{name,...figures[name]});
}

import {buildCast,type Role} from './dossierCast';
import {campOf,personName,shotIndex,yellowTurbanShots} from './yellowTurbanScenes';

// How each person is introduced on screen. Roles say what the viewer needs in order to follow the scene.
const roles:Record<string,Role>={
  'liu-hong':['Emperor of Han','漢天子'],
  'zhang-rang':['Chief of the palace eunuchs','十常侍之首'],
  'zhang-jue':['Failed scholar','不第秀才'],
  'nanhua':['Hermit with a magic book','授書的老仙'],
  'yang-ci':['Minister of Han','漢司徒'],
  'ma-yuanyi':['Zhang Jue’s agent in the capital','張角派往京師的心腹'],
  'tang-zhou':['Zhang Jue’s disciple','張角弟子'],
  'feng-xu':['Eunuch who joins the plot','答應內應的宦官'],
  'zhang-bao':['Zhang Jue’s brother','張角之弟'],
  'zhang-liang':['Zhang Jue’s brother','張角之弟'],
  'he-jin':['The empress’s brother','何皇后之兄'],
  'lu-zhi':['General of Han in the north','北中郎將'],
  'huangfu-song':['General of Han','左中郎將'],
  'zhu-jun':['General of Han','右中郎將'],
  'zhang-jun':['Official at court','朝中郎中'],
  'liu-bei':['Mat seller of royal blood','織蓆販履的宗室'],
  'zhang-fei':['Wine seller and butcher','賣酒屠豬的莊主'],
  'guan-yu':['On the run for five years','亡命江湖五六年'],
  'deng-mao':['Yellow Turban champion','黃巾副將'],
  'cheng-yuanzhi':['Yellow Turban general','黃巾將領'],
  'bo-cai':['Yellow Turban leader','黃巾渠帥'],
  'peng-tuo':['Yellow Turban leader','黃巾渠帥'],
  'bu-ji':['Yellow Turban leader','黃巾渠帥'],
  'cao-cao':['Cavalry commander of Han','騎都尉'],
  'xu-shao':['Famous judge of men','善評人物的名士'],
  'zuo-feng':['Eunuch sent by the emperor','天子派來的宦官'],
  'dong-zhuo':['General from the western frontier','西涼出身的將領'],
  'zhao-hong':['Holds Wan for the rebels','據守宛城的黃巾首領'],
  'sun-xia':['Last rebel leader at Wan','宛城黃巾餘部首領'],
  'sun-jian':['Officer under Zhu Jun','朱儁麾下司馬'],
  'yan-zhong':['Former magistrate','前信都縣令'],
  'inspector':['Sent to judge county officials','巡察屬縣的官員'],
  'jian-shuo':['Eunuch who commands the palace army','統領禁軍的宦官'],
  'pan-yin':['Officer under Jian Shuo','蹇碩的司馬'],
  'yuan-shao':['Officer and ally of He Jin','何進的盟友，校尉'],
  'liu-bian':['The new emperor','新立的少帝'],
  'guo-sheng':['Palace eunuch','中常侍'],
  'empress-dowager-dong':['Liu Xie’s grandmother','劉協的祖母'],
  'empress-he':['Mother of the new emperor','少帝之母'],
  'dong-chong':['Nephew of Empress Dowager Dong','董太后之姪'],
  'chen-lin':['Secretary to He Jin','何進的主簿'],
};
// Roles that change, from the named shot onward.
const changes:[from:string,person:string,role:Role][]=[
  ['zj-4','zhang-jue',['Founder of the Way of Great Peace','太平道首領']],
  ['ri-2','zhang-jue',['General of Heaven','天公將軍']],
  ['pg-3','zhang-fei',['Sworn brother of Liu Bei','劉備義弟']],
  ['pg-3','guan-yu',['Sworn brother of Liu Bei','劉備義弟']],
  ['pg-3','liu-bei',['Eldest of the three brothers','桃園三兄弟之長']],
  ['lz-2','liu-bei',['Lu Zhi’s old student','盧植舊日門生']],
  ['lz-5','lu-zhi',['Prisoner of the court','被押解的囚徒']],
  ['dz-1','liu-bei',['Volunteer with no rank','無官無職的義兵首領']],
  ['gz-1','zhang-liang',['Leads the rebels now','繼領黃巾軍']],
  ['gz-5','zhang-bao',['Last of the Zhang brothers','張氏三兄弟僅存者']],
  ['ht-1','huangfu-song',['The general who won the war','平定黃巾的功臣']],
  ['in-1','liu-bei',['Police chief of Anxi','安喜縣尉']],
  ['who-he-jin','he-jin',['Top general, the empress’s brother','大將軍，何皇后之兄']],
];
const houses:Record<string,'wei'|'shu'|'wu'>={'cao-cao':'wei','liu-bei':'shu','guan-yu':'shu','zhang-fei':'shu','sun-jian':'wu'};

// Shots whose pair is not simply the acting person and the first other name in the caption.
const pairs:Record<string,string>={
  'zj-3':'zhang-jue nanhua','zj-6':'yang-ci liu-hong','pl-1':'ma-yuanyi feng-xu','pl-2':'zhang-jue zhang-liang','ri-4':'liu-hong zhang-rang',
  'ri-6':'zhang-jun liu-hong','pg-2':'zhang-fei liu-bei','cs-4':'huangfu-song bo-cai','cs-5':'cao-cao xu-shao','lz-4':'zuo-feng liu-hong',
  'lz-6':'zhang-fei liu-bei','dz-1':'dong-zhuo zhang-jue','dz-3':'guan-yu zhang-jue','gz-1':'zhang-liang huangfu-song','ht-3':'huangfu-song yan-zhong',
  'in-1':'liu-bei','in-4':'zhang-fei inspector','in-5':'zhang-fei inspector','in-7':'liu-bei inspector','su-5':'empress-dowager-dong empress-he',
  'su-6':'he-jin dong-chong',
};
// Everyone standing together in the scene, shown side by side.
const together:Record<string,string>={
  'pl-2':'zhang-jue zhang-bao zhang-liang',
  'ri-5':'lu-zhi huangfu-song zhu-jun',
  'pg-three':'liu-bei guan-yu zhang-fei',
  'pg-offer':'liu-bei guan-yu zhang-fei',
  'pg-2':'liu-bei guan-yu zhang-fei',
  'pg-3':'liu-bei guan-yu zhang-fei',
  'pg-4':'liu-bei guan-yu zhang-fei',
  'dz-2':'liu-bei guan-yu zhang-fei',
  'dz-3':'liu-bei guan-yu zhang-fei',
  'dz-6':'liu-bei guan-yu zhang-fei',
  'dz-7':'liu-bei guan-yu zhang-fei',
  'in-7':'liu-bei guan-yu zhang-fei',
  'cs-6':'cao-cao huangfu-song zhu-jun',
};
export const {figure:yellowTurbanFigure,cast:yellowTurbanCast,group:yellowTurbanGroup}=buildCast(yellowTurbanShots,{personName,shotIndex,campOf,roles,changes,houses,pairs,together});

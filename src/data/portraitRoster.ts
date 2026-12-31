import {chapterCast} from './chapterCast';
import {expandedCast} from './expandedCast';
import {openingCast} from './openingCast';
import {CHARACTERS} from './characters';

const people = [
 ['Cao Cao','曹操','Led the relief of Baima and the strike on Wuchao.','率軍解白馬之圍，後親自奇襲烏巢。'],
 ['Yuan Shao','袁紹','Led the northern coalition from Liyang to the siege of Guandu.','率北方大軍自黎陽南下，進圍官渡。'],
 ['Liu Yan','劉延','Administrator of Dong Commandery. He held Baima against Yan Liang.','東郡太守，在白馬抵禦顏良。'],
 ['Yan Liang','顏良','Led the advance on Baima for Yuan Shao. Guan Yu killed him during the relief.','奉袁紹之命進攻白馬，解圍時被關羽斬殺。'],
 ['Guan Yu','關羽','Repaid Cao Cao by killing Yan Liang at Baima, then left to rejoin Liu Bei on Yuan Shao’s side.','在白馬斬顏良報答曹操，隨後辭別曹操，回到投奔袁紹的劉備身邊。'],
 ['Zhang Liao','張遼','Advanced alongside Guan Yu in the relief of Baima.','與關羽一同擔任白馬援軍的先鋒。'],
 ['Wen Chou','文醜','Pursued Cao Cao with Liu Bei and died in the fighting near Yanjin.','與劉備追擊曹操，在延津附近戰死。'],
 ['Liu Bei','劉備','Joined Yuan Shao after losing his base. Pursued Cao Cao alongside Wen Chou at Yanjin. Guan Yu later returned to his service.','失去根據地後投奔袁紹，在延津與文醜一同追擊曹軍，後與關羽重聚。'],
 ['Xu Huang','徐晃','Fought in Cao Cao’s relief and counterattack operations.','參與曹軍的解圍與反擊。'],
 ['Chunyu Qiong','淳于瓊','One of the commanders guarding the grain convoy attacked at Wuchao.','負責護送糧草的將領之一，在烏巢遭曹軍突襲。'],
 ['Xu You','許攸','Left Yuan Shao and advised Cao Cao to strike the grain convoy.','離開袁紹，向曹操獻計突襲糧隊。'],
 ['Cao Hong','曹洪','Held the camp at Guandu while Cao Cao attacked Wuchao.','曹操突襲烏巢時留守官渡大營。'],
 ['Zhang He','張郃','Attacked Cao Hong’s position, then defected to Cao Cao alongside Gao Lan.','進攻曹洪的陣地，後與高覽一同投降曹操。'],
 ['Gao Lan','高覽','Joined Zhang He in abandoning the assault and surrendering to Cao Cao.','與張郃放棄進攻，投降曹操。'],
 ['Xun Yu','荀彧','Advised Cao Cao to continue holding Guandu when supplies ran low.','曹軍糧草將盡時，勸曹操堅守官渡。'],
 ['Guo Jia','郭嘉','Strategist in Cao Cao’s circle during the struggle with Yuan Shao.','曹操與袁紹爭雄時的謀士。']
];
const additional = [
 ['Emperor Xian','漢獻帝','Han emperor whose court Cao Cao brought to Xu.','曹操迎至許縣的漢朝皇帝。'],
 ['Tian Feng','田豐','Adviser who urged Yuan Shao to fight a longer war.','主張持久戰的袁紹謀士。'],
 ['Ju Shou','沮授','Yuan Shao’s adviser who warned against a hasty battle.','勸袁紹避免急於決戰的謀士。'],
 ['Gongsun Zan','公孫瓚','Yuan Shao’s northern rival at Yijing.','在易京與袁紹爭雄的北方軍閥。'],
 ['Sun Jian','孫堅','Father of Sun Ce and Sun Quan.','孫策與孫權之父。'],
 ['Sun Ce','孫策','Sun Jian’s eldest son and commander in Jiangdong.','孫堅長子，率軍開拓江東。'],
 ['Yuan Shu','袁術','Warlord based in Huainan.','割據淮南的軍閥。'],
 ['Liu Biao','劉表','Governor of Jing Province.','荊州牧。'],
 ['Ma Chao','馬超','Cavalry commander from Liang Province.','涼州騎將。'],
 ['Huang Zhong','黃忠','Veteran general in Liu Bei’s army.','劉備麾下的老將。'],
 ['Cao Ren','曹仁','General of the Cao clan.','曹氏宗族將領。'],
 ['Xun You','荀攸','Strategist behind the feint that relieved Baima.','獻計聲東擊西、解白馬之圍的謀士。'],
 ['Jia Xu','賈詡','Strategist who served Zhang Xiu and Cao Cao.','曾為張繡與曹操效力的謀士。'],
 ['Huang Gai','黃蓋','Sun family veteran who proposed the fire attack at Red Cliffs.','在赤壁提出火攻之策的孫氏老將。'],
 ['He Jin','何進','General-in-chief of the Eastern Han.','東漢大將軍。'],
 ['Huangfu Song','皇甫嵩','Han commander in the Yellow Turban campaign.','平定黃巾之亂的漢軍將領。'],
 ['Xiahou Yuan','夏侯淵','Cao Cao’s commander in Hanzhong.','曹操麾下鎮守漢中的將領。'],
 ['Yu Jin','于禁','General in Cao Cao’s army.','曹操麾下將領。'],
 ['Cao Shuang','曹爽','Wei regent alongside Sima Yi.','與司馬懿共同輔政的魏國大臣。'],
 ['Ma Su','馬謖','Shu commander at Jieting.','街亭之戰的蜀軍將領。'],
 ['Meng Huo','孟獲','Southern leader in the Nanzhong campaign.','南中戰役中的地方首領。'],
 ['Yong Kai','雍闓','Local leader in Nanzhong.','南中地方首領。'],
 ['Du Yu','杜預','Jin commander in the campaign against Wu.','晉軍伐吳主將之一。'],
 ['Jia Chong','賈充','Senior minister of Western Jin.','西晉重臣。'],
 ['Wang Hun','王渾','Jin general on the Yangtze front.','長江戰線的晉軍將領。'],
 ['Wang Jun','王濬','Commander of the Jin fleet sailing down the Yangtze.','率晉軍水師順江而下的將領。'],
 ['Sun Hao','孫皓','Emperor of Eastern Wu.','東吳皇帝。'],
 ['Sima Zhao','司馬昭','Wei regent and father of Sima Yan.','魏國權臣，司馬炎之父。'],
 ['Sima Yan','司馬炎','Founding emperor of Western Jin.','西晉開國皇帝。'],
 ['Liu Shan','劉禪','Liu Bei’s son and successor.','劉備之子，蜀漢後主。']
];

export const roster = [
 ...people,
 ...CHARACTERS.filter(c=>!people.some(p=>p[0]===c.name.en)).map(c=>[c.name.en,c.name.zh,c.roleSummary]),
 ...additional,
 ...openingCast,
 ...expandedCast,
 ...chapterCast
];

export const portraits = new Map(roster.map(([name])=>[
 name, '/assets/portraits/'+name.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f()’]/g,'').replaceAll(' ','-')+'.png'
]));

export const defaults = {
  advisor: '/assets/portraits/default-advisor.png',
  general: '/assets/portraits/default-general.png',
  civilian: '/assets/portraits/default-civilian.png',
  lady: '/assets/portraits/default-court-lady.png'
};

export function fallbackPortrait(role='', fallback:keyof typeof defaults='civilian') {
  if (/\b(advis[eo]r|strategist|scholar|counsell?or|secretary|minister)\b|軍師|謀士/i.test(role)) return defaults.advisor;
  if (/\b(general|commander|officer|captain|warrior|cavalry)\b|將軍|武將/i.test(role)) return defaults.general;
  if (/^(empress|consort|court lady|princess|lady)\b|皇后|公主/i.test(role)) return defaults.lady;
  return defaults[fallback];
}

const portraitAliases=new Map([
  ['Diaochan','Diao Chan'],
  ['Lady Zhen','Zhen Ji'],
  ['Lu Bu’s daughter','Lu Lingqi'],
]);

export function portraitFor(name:string){
  return portraits.get(portraitAliases.get(name) ?? name);
}

import type {Playback} from './usePlayback';
import {translated} from '../data/reader';

// English voices misread pinyin. Spell names by sound so each person is always said the same way.
const spoken:[RegExp,string][]=[
  ['Gao Shun','Gow Shwun'],['Cao Xing','Tsao Shing'],['Hou Cheng','Ho Chung'],['Song Xian','Song Shyen'],['Wei Xu','Way Shoo'],['Mi Zhu','Mee Joo'],['Che Zhou','Chuh Joe'],['Mi Heng','Mee Hung'],['Ji Ping','Jee Ping'],['Cheng Yu','Chung Yoo'],['Ma Teng','Mah Tung'],['Chen Lin','Chun Lin'],['Huang Zu','Hwahng Dzoo'],
  ['Xu Gong','Shoo Gong'],['Yu Ji','Yoo Jee'],['Zhang Zhao','Jahng Jow'],['Mangdang','Mahng-dahng'],['Pengcheng','Pung-chung'],['Rang','Rahng'],['Dantu','Dahn-too'],['Xuchang','Shoo-chahng'],
  ['Yang Feng','Yahng Fung'],['Xu Huang','Shoo Hwahng'],['Xu Chu','Shoo Choo'],['Dong Cheng','Dong Chung'],['Li Yue','Lee Yweh'],['Han Xian','Hahn Shyen'],['Zhang Ji','Jahng Jee'],['Dong Zhao','Dong Jow'],['Man Chong','Mahn Chong'],
  ['Yuan Shu','Ywen Shoo'],['Ji Ling','Jee Ling'],['Cao Bao','Tsao Bao'],['Chen Gui','Chun Gway'],['Chen Deng','Chun Dung'],['Qiao Rui','Chyow Ray'],['Wang Hou','Wahng Ho'],['Cao Ang','Tsao Ahng'],['Dian Wei','Dyen Way'],['Zhang Xiu','Jahng Shyo'],['Lady Zou','Lady Dzo'],
  ['Sun Ce','Swun Tsuh'],['Zhou Yu','Joe Yoo'],['Zhou Tai','Joe Tie'],['Sun Quan','Swun Chwen'],['Liu Yao','Lyo Yow'],['Taishi Ci','Tie-shih Tsuh'],['Yan Baihu','Yen Bye-hoo'],['Wang Lang','Wahng Lahng'],['Hua Tuo','Hwah Twor'],['Xiang Yu','Shyahng Yoo'],['Fan Kuai','Fahn Kwye'],
  ['Qu’a','Choo-ah'],['Shouchun','Show-chun'],['Kuaiji','Kwye-jee'],['Xiapi','Shyah-pee'],['Xiaopei','Shyow-pay'],['Xuyi','Shoo-ee'],['Niuzhu','Nyo-joo'],['Moling','Mor-ling'],['Xuancheng','Shwen-chung'],
  ['Dong Zhuo','Dong Jwor'],['Lu Bu','Loo Boo'],['He Jin','Huh Jin'],['Zheng Tai','Jung Tie'],['Zhang Rang','Jahng Rahng'],
  ['Liu Bian','Lyo Byen'],['Liu Xie','Lyo Shyeh'],['Ding Yuan','Ding Ywen'],['Li Su','Lee Soo'],['Li Ru','Lee Roo'],
  ['Wang Yun','Wahng Yoon'],['Wang Kuang','Wahng Kwahng'],['Chen Gong','Chun Gong'],['Lü Boshe','Lyoo Bor-shuh'],['Lü Gong','Lyoo Gong'],['Lü','Lyoo'],
  ['Sun Jian','Swun Jyen'],['Zu Mao','Dzoo Mao'],['Cheng Pu','Chung Poo'],['Hua Xiong','Hwah Shyong'],['Hu Zhen','Hoo Jun'],
  ['Zhang Fei','Jahng Fay'],['Yang Biao','Yahng Byow'],['Li Jue','Lee Jweh'],['Zhao Jian','Jow Jyen'],['Guo Si','Gwor Suh'],['Xu Rong','Shoo Rong'],['Xiahou Dun','Shyah-ho Dwun'],
  ['Liu Biao','Lyo Byow'],['Diaochan','Dyow-chahn'],['Hulao','Hoo-lao'],['Xingyang','Shing-yahng'],['Xiangyang','Shyahng-yahng'],
  ['Chang’an','Chahng-ahn'],['Zhongmou','Jong-moh'],['Yangren','Yahng-ren'],['Fengyi','Fung-yee'],['Mei','May'],
  ['Cao Cao','Tsao Tsao'],['Cao Hong','Tsao Hong'],['Yuan Shao','Ywen Shao'],['Yuan Tan','Ywen Tahn'],['Yuan','Ywen'],
  ['Emperor Xian','Emperor Shyen'],['Gongsun Zan','Gong-soon Zahn'],['Tian Feng','Tyen Fung'],['Ju Shou','Joo Show'],
  ['Guo Tu','Gwor Too'],['Xu You','Shoo Yoh'],['Xun You','Shoon Yoh'],['Xun Yu','Shoon Yoo'],['Jia Xu','Jah Shoo'],
  ['Xu Province','Shoo Province'],['Xu','Shoo'],['Guan Yu','Gwan Yoo'],['Zhang Liao','Jahng Lyow'],['Zhang He','Jahng Huh'],
  ['Gao Lan','Gow Lahn'],['Yan Liang','Yen Lyahng'],['Wen Chou','Wen Choh'],['Chunyu Qiong','Chwun-yoo Chyong'],
  ['Liu Yan','Lyo Yen'],['Liu Bei','Lyo Bay'],['Guandu','Gwan-doo'],['Wuchao','Woo-chow'],['Baima','Bye-mah'],
  ['Yanjin','Yen-jin'],['Yangwu','Yahng-woo'],['Liyang','Lee-yahng'],['Luoyang','Lwor-yahng'],['Yijing','Ee-jing'],['Ye','Yeh'],
].map(([name,sound])=>[new RegExp('\\b'+name+'\\b','g'),sound]);
export const spokenText=(caption:string)=>spoken.reduce((text,[name,sound])=>text.replace(name,sound),caption);

/** Speed the voice up only when a line would otherwise outlast its shot. */
export function speechRate(text:string,zh:boolean,seconds:number) {
  return Math.min(1.35,Math.max(1,text.length/(zh?4.4:14.5)/Math.max(1,seconds-.5)));
}

function voiceFor(zh:boolean) {
  const voices=speechSynthesis.getVoices().filter(v=>zh?/^zh/i.test(v.lang):/^en/i.test(v.lang));
  const order=zh?[/zh[-_]TW/i,/zh/i]:[/natural|premium|enhanced/i,/google|daniel|samantha/i,/en/i];
  for(const want of order){
    const found=voices.find(v=>want.test(v.name+' '+v.lang));
    if(found)return found;
  }
}

export const canNarrate=()=>typeof window!=='undefined'&&'speechSynthesis' in window;

/** Read the caption on screen, so the voice always matches the text. Returns a stop function. */
export function narrate(playback:Playback,zh:boolean) {
  const {shot,speed}=playback;
  if(!shot||!canNarrate())return ()=>{};
  // A line resumed late would run into the next shot. Wait for that shot instead.
  const left=shot.seconds-playback.elapsed();
  const caption=zh?translated(shot.moment.id,shot.step.order)[1]:shot.caption;
  if(left<shot.seconds*.6)return ()=>{};
  const line=new SpeechSynthesisUtterance(zh?caption:spokenText(caption));
  line.lang=zh?'zh-TW':'en-US';
  const voice=voiceFor(zh);
  if(voice)line.voice=voice;
  line.rate=speechRate(caption,zh,left)*speed;
  speechSynthesis.cancel();
  speechSynthesis.speak(line);
  return ()=>speechSynthesis.cancel();
}

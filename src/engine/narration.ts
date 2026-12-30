import type {Playback} from './usePlayback';
import {translated} from '../data/reader';

// English voices misread pinyin. Spell names by sound so each person is always said the same way.
const spoken:[RegExp,string][]=[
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

import {portraitFor} from './portraitRoster';
// Painted faces come as sheets of equal cells, read left to right, then top to bottom.
// Anyone not listed here gets a name seal instead of a face.
export type PortraitSheet={src:string;columns:number;rows:number;names:readonly string[];
  /** False while the picture is still to be painted. Until then its people keep their name seals. */
  ready?:boolean};

const all:readonly PortraitSheet[]=[
  {src:'/assets/commanders.png',columns:4,rows:4,names:[
    'Cao Cao','Yuan Shao','Liu Yan','Yan Liang',
    'Guan Yu','Zhang Liao','Wen Chou','Liu Bei',
    'Xu Huang','Chunyu Qiong','Xu You','Cao Hong',
    'Zhang He','Gao Lan','Xun Yu','Guo Jia']},
  // One face each. Prompts: docs/pictures/1-portraits.md.
  {src:'/assets/portraits/zhao-yun.png',columns:1,rows:1,names:['Zhao Yun'],ready:true},
  {src:'/assets/portraits/zhang-fei.png',columns:1,rows:1,names:['Zhang Fei'],ready:true},
  {src:'/assets/portraits/zhuge-liang.png',columns:1,rows:1,names:['Zhuge Liang'],ready:true},
];
export const waitingPortraits=all.filter(s=>s.ready===false);
export const portraitSheets=all.filter(s=>s.ready!==false);

const along=(cell:number,cells:number)=>cells>1?cell*100/(cells-1)+'%':'0%';

export function portraitStyle(name:string,sheets=portraitSheets) {
  const file=sheets===portraitSheets && portraitFor(name);
  if(file)return {backgroundImage:"url('"+file+"')",backgroundSize:"cover",backgroundPosition:"center"};
  const sheet=sheets.find(s=>s.names.includes(name));
  if(!sheet)return;
  const i=sheet.names.indexOf(name),{columns,rows}=sheet;
  return {
    backgroundImage:`url('${sheet.src}')`,
    backgroundSize:`${columns*100}% ${rows*100}%`,
    backgroundPosition:along(i%columns,columns)+' '+along(Math.floor(i/columns),rows),
  };
}

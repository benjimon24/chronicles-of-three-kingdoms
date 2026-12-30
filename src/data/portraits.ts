// Painted faces come as sheets of equal cells, read left to right, then top to bottom.
// Anyone not listed here gets a name seal instead of a face.
export type PortraitSheet={src:string;columns:number;rows:number;names:readonly string[]};

export const portraitSheets:readonly PortraitSheet[]=[
  {src:'/assets/commanders.png',columns:4,rows:4,names:[
    'Cao Cao','Yuan Shao','Liu Yan','Yan Liang',
    'Guan Yu','Zhang Liao','Wen Chou','Liu Bei',
    'Xu Huang','Chunyu Qiong','Xu You','Cao Hong',
    'Zhang He','Gao Lan','Xun Yu','Guo Jia']},
  // The Dong Zhuo sheet goes here once it is painted: see docs/portraits-dong-zhuo.md.
];

const along=(cell:number,cells:number)=>cells>1?cell*100/(cells-1)+'%':'0%';

export function portraitStyle(name:string,sheets=portraitSheets) {
  const sheet=sheets.find(s=>s.names.includes(name));
  if(!sheet)return;
  const i=sheet.names.indexOf(name),{columns,rows}=sheet;
  return {
    backgroundImage:`url('${sheet.src}')`,
    backgroundSize:`${columns*100}% ${rows*100}%`,
    backgroundPosition:along(i%columns,columns)+' '+along(Math.floor(i/columns),rows),
  };
}

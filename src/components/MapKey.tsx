import {useChinese} from '../data/reader';
import {banners,mapFaction} from '../data/mapPalette';
import type {WorldSnapshot} from '../engine/worldEngine';
import type {LocationCategory} from '../types/atlas';
import {renderArmyIcon,renderEmperorSvg} from './armyIcons';
import {getLocationLegendSvg} from './locationIcons';

export interface Side {key:string;color:string;en:string;zh:string}
const names:Record<string,[string,string]>={
  court:['Emperor Xian','漢獻帝'],yuan:['Yuan Shao','袁紹'],dong:['Dong Zhuo','董卓'],turban:['Yellow Turbans','黃巾'],
  biao:['Liu Biao','劉表'],zhang:['Liu Zhang','劉璋'],lu:['Lu Bu','呂布'],tao:['Tao Qian','陶謙'],huai:['Yuan Shu','袁術'],han:['Other warlords','其他群雄'],jin:['Western Jin','西晉'],
};
// Each family ruled as warlords before founding a dynasty.
const rulers:Record<string,[until:number,before:[string,string],after:[string,string]]>={
  wei:[220,['Cao Cao','曹操'],['Cao Wei','曹魏']],
  shu:[221,['Liu Bei','劉備'],['Shu Han','蜀漢']],
  wu:[222,['Sun family','孫氏'],['Eastern Wu','東吳']],
};
/** Everyone whose color is on the map right now, in a fixed order. */
export function sidesOnMap(world:WorldSnapshot,secondary:boolean,others=false):Side[] {
  const found=new Map<string,Side>();
  // Nobody wears the yellow scarf until the rising.
  const risen=world.territories.some(t=>!t.influence&&mapFaction(t.factionId,t.id).banner==='turban')||world.moment.order>3;
  const add=(style:ReturnType<typeof mapFaction>)=>{
    const key=style.banner??style.id;
    if(key==='contested'||found.has(key))return;
    const ruler=rulers[key];
    const told=world.chapter.id==='ch01-yellow-turbans'?(key==='han'?['Han court and its generals','漢廷與官軍']:key==='shu'?['Liu Bei and his brothers','劉備三兄弟']:key==='wu'?['Sun Jian','孫堅']:key==='turban'&&!risen?['Zhang Jue and his followers','張角與信眾']:undefined):world.chapter.id==='ch02-dong-zhuo'?(key==='han'?['Others','其他人物']:key==='yuan'&&world.year>189?['The lords, led by Yuan Shao','袁紹與諸侯']:key==='dong'&&world.moment.id==='dz-wy'?['Dong Zhuo’s old generals','董卓舊部']:undefined):world.chapter.id==='ch04-emperor-and-tigers'&&key==='dong'?['Li Jue and Guo Si','李傕、郭汜']:['ch03-cao-cao-revenge','ch04-emperor-and-tigers','ch05-fall-of-lu-bu','ch07-sleeping-dragon'].includes(world.chapter.id)&&key==='han'?['Others','其他人物']:world.chapter.id==='ch07-sleeping-dragon'&&key==='biao'&&world.moment.order>13?(world.moment.id==='sd-se'?['Liu Qi','劉琦']:['Liu Biao’s family','劉表一家']):world.chapter.id==='ch05-chibi'&&key==='biao'?['Liu Qi','劉琦']:world.chapter.id==='ch05-chibi'&&key==='wu'?['Sun Quan','孫權']:undefined;
    const [en,zh]=told??(key==='yuan'&&world.year>=202?['The Yuan family','袁氏']:ruler?(world.year<ruler[0]?ruler[1]:ruler[2]):names[key]);
    found.set(key,{key,color:style.color,en,zh});
  };
  // Two emperors reign in each of the first two chapters, so the key names the one on the map.
  const emperor=world.activeArmies.find(a=>a.id==='court');
  if(emperor&&['ch01-yellow-turbans','ch02-dong-zhuo'].includes(world.chapter.id))found.set('court',{key:'court',color:mapFaction('han','court').color,en:'The emperor',zh:'天子'});
  for(const a of world.activeArmies)add(mapFaction(a.factionId,a.id,a.commanderId));
  for(const t of world.territories)if(secondary||!world.secondaryTerritoryIds.has(t.id))add(mapFaction(t.factionId,t.id));
  if(others)add(mapFaction('han',''));
  const order=['court','yuan','wei','shu'];
  const rank=(k:string)=>order.includes(k)?order.indexOf(k):order.length;
  return [...found.values()].sort((a,b)=>rank(a.key)-rank(b.key));
}
export function SideKey({world,secondary,others}:{world:WorldSnapshot;secondary:boolean;others:boolean}) {
  const zh=useChinese();
  return <ul className="side-key" aria-label={zh?'各方顏色':'Who each color stands for'}>
    {sidesOnMap(world,secondary,others).map(s=><li key={s.key}><i style={{background:s.color}}/>{zh?s.zh:s.en}</li>)}
    {world.territories.some(t=>t.influence)&&<li><i className="influence" style={{background:banners.turban.landColor}}/>{zh?'張角信眾所在':'Where Zhang Jue has followers'}</li>}
    {world.territories.some(t=>t.factionId==='contested'&&!mapFaction(t.factionId,t.id).banner)&&<li><i className="contested"/>{zh?'交戰地帶':'Fought over'}</li>}
  </ul>;
}

const places:Record<LocationCategory,[string,string]>={
  capital:['Capital','都城'],city:['Town','城邑'],fort:['Fortress','堡壘'],camp:['Army camp','軍營'],
  depot:['Grain store','糧倉'],crossing:['Ferry','渡口'],pass:['Mountain pass','關隘'],battlefield:['Battle site','戰場'],
};
const sample=(kind:'infantry'|'cavalry'|'navy',status:'marching'|'routed'='marching')=>
  renderArmyIcon({kind,color:'#2361B2',borderColor:'#60A5FA',status,size:22});
/** `only` limits the list to the places in view. */
export function SymbolKey({only,emperor=true}:{only?:LocationCategory[];emperor?:boolean}) {
  const zh=useChinese();
  const row=(svg:string,label:string)=><li key={label}><span dangerouslySetInnerHTML={{__html:svg}}/>{label}</li>;
  return <ul className="symbol-key" aria-label={zh?'符號':'Symbols'}>
    {row(sample('infantry'),zh?'步兵':'Infantry')}
    {row(sample('cavalry'),zh?'騎兵':'Cavalry')}
    {row(sample('navy'),zh?'水軍':'Navy')}
    {row(sample('infantry','routed'),zh?'潰軍':'Beaten army')}
    {emperor&&row(renderEmperorSvg(22),zh?'天子':'Emperor')}
    {(Object.keys(places) as LocationCategory[]).filter(c=>!only||only.includes(c))
      .map(c=>row(getLocationLegendSvg(c),places[c][zh?1:0]))}
  </ul>;
}
export function LineKey({modern}:{modern:boolean}) {
  const zh=useChinese();
  return <ul className="line-key">
    <li><i className="river"/>{zh?'河流':'River'}</li>
    <li><i className="canal"/>{zh?'運河':'Canal'}</li>
    <li><i className="march"/>{zh?'行軍':'March'}</li>
    <li><i className="raid"/>{zh?'突襲、撤退或水路':'Attack, retreat or voyage'}</li>
    {modern&&<li><i className="modern"/>{zh?'現代國界與黃河':'Modern borders and Yellow River'}</li>}
    <li className="note">{zh?'徽記邊框顏色表示控制者，灰邊無主。近景中的田地、樹木與村落僅為示意。':'A place’s rim shows who holds it. Gray means no one. Fields, trees and villages in close views are illustrative.'}</li>
  </ul>;
}

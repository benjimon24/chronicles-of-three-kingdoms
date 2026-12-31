import {ids,plan} from '../data/guanduPlan';
import {postZh,summaryZh,detailZh} from '../data/fieldZh';
import {Portrait,hasPortrait} from './Library';
import {contextZh,fieldChanges,translated,citations,useChinese} from '../data/reader';
import {guanduScenes} from '../data/guanduScenes';
import {guandu} from '../engine/guanduFilm';
import type { WorldSnapshot } from '../engine/worldEngine';

type Command='han'|'wei'|'shu'|'court';
export type ForceSide = Command|'both';
export type ForceRequest = { side:ForceSide; unit?:string };
const leadersEn = {han:'Yuan Shao',wei:'Cao Cao',shu:'Liu Bei',court:'Imperial court'};
const context:Record<string,string[]> = {
  'guandu-m1':[
    'Liyang gives Yuan Shao a staging ground on the north bank, opposite Baima.',
    'The advance force can attack before the main army crosses. The annals name the commanders but give no ferry site.',
    'The river makes it harder for the besiegers to call on the main army for immediate help.',
    'The road north leads to two crossings. Threatening one could draw troops away from the other.'],
  'guandu-m2':[
    'A crossing here would put Cao Cao behind the troops facing Baima.',
    'Every unit sent west is farther from the siege to the east.',
    'Speed matters. The relief force must reach Baima before the detachment can return.',
    'Relief gives Cao Cao time to evacuate the town instead of leaving a garrison exposed.'],
  'guandu-m2b-yanjin':[
    'This is the main crossing. Earlier, only the advance force had attacked Baima on the south bank.',
    'The pursuing horsemen arrive ahead of the bulk of Yuan Shao’s army.',
    'The carts draw some riders away from the others, giving the smaller force an opening.',
    'Xu Huang’s biography places him here. The annals describe a collective charge.'],
  'guandu-m3':[
    'Guan Yu’s biography places his departure after Baima. Liu Bei’s mentions the reunion during the campaign around Runan. Neither gives the precise date or route.',
    'Guandu protects the approach to the imperial seat at Xuchang. Withdrawal would leave that road open.',
    'Neither side can force a breakthrough. Both now depend on the next shipment of grain.',
    'The annals place the convoy forty li north of the main camp. Its position here is schematic.'],
  'guandu-m3b-xuyou':[
    'A strike at the imperial seat could have forced Cao Cao to abandon his defenses.',
    'Xu You knows the northern army’s supply arrangements. His departure puts the convoy at risk.',
    'The barefoot welcome and the exchange about grain come from the Cao Man Zhuan, preserved in Pei Songzhi’s commentary.',
    'The convoy has a substantial escort. Surprise gives a smaller force a chance.'],
  'guandu-m4':[
    'The camp must survive without the raiding party. Losing Guandu would expose the road to Xuchang.',
    'The annals date the arrival to dawn. The Cao Man Zhuan adds the borrowed banners and bundles of kindling.',
    'Zhang He favors relieving the convoy. Guo Tu argues that attacking Guandu will bring Cao Cao back.',
    'Cao Cao keeps his men together to finish the attack before the relief force can intervene.'],
  'guandu-m4b-defection':[
    'This attack overlaps the fight at Wuchao. The map now follows the other front.',
    'The northern army has lost its supplies without taking the opposing camp.',
    'Zhang He’s biography places the rout first. Cao Cao’s annals put the surrender first.',
    'The northern army must feed its men while the route back to the river is still open.'],
  'guandu-m5':[
    'The siege lines no longer protect the headquarters or the baggage behind them.',
    'The sources agree on the escape but give different accounts of the size of the escort.',
    'Yuan Shao retains territory north of the river. The contest continues after his death in 202.',
    'The annals record the burning of the letters. The explanation attributed to Cao Cao comes from the Wei Shi Chun Qiu, quoted in the commentary.'],
};

export function FieldReport({world,order,request,onOpen,onClose,onFocus}:{
  world:WorldSnapshot;order:number;request:ForceRequest|null;
  onOpen:(side:ForceSide,unit?:string)=>void;onClose:()=>void;onFocus:(id:string)=>void;
}) {
  const step = world.moment.steps![order-1];
  const zh=useChinese();
  const leaders=zh?{han:'袁紹',wei:'曹操',shu:'劉備',court:'漢廷'}:leadersEn;
  const chapter=plan[ids.indexOf(world.moment.id)];
  const {beat,annals:source,promise,duel,guanYu,zhangHe,volumes}=citations(world.moment.id,order);
  const bySide = (side:Command) => world.activeArmies.filter(a=>(a.id==='court'?'court':a.factionId)===side);
  const sides = (['han','wei','shu','court'] as const).filter(s=>bySide(s).length||request?.side===s);

  const campaign = (side:Command) => {
    const records = new Map<string,Set<number>>();
    for(const moment of guandu.moments) {
      for(const scene of guanduScenes[moment.id]??[]) for(const a of scene.armies) {
        if ((a.id==='court'?'court':a.factionId) !== side) continue;
        const name = zh?a.commanderLabel.zh:a.commanderLabel.en;
        if (!records.has(name)) records.set(name,new Set());
        records.get(name)!.add(moment.order);
      }
    }
    return [...records];
  };
  return <section className="field-report" data-reader="action">
    <p>{zh?translated(world.moment.id,order)[2]:step.text}</p>
    <details className="step-context">
      <summary>{zh?'戰局與史料':'Why it matters · Sources'}</summary>
      {fieldChanges[beat]&&<p className="field-change"><strong>{zh?'兵力與變動':'Forces & losses'}</strong> {fieldChanges[beat][zh?1:0]}</p>}
      {source&&<a className="source-note" target="_blank" rel="noreferrer" href={'https://zh.wikisource.org/wiki/三國志/卷01#:~:text='+encodeURIComponent(source[2])}>
        {zh?source[0]:source[1]} · 三國志 卷一 ↗
      </a>}
      <p>{zh?(promise?'本傳以「初」字追述此事，未載年月。張遼擔心好友安危一節，出自裴注所引《傅子》。':contextZh[beat-1])??chapter.steps[0].zh:chapter.note??context[world.moment.id]?.[order-1]}</p>
      {promise&&<a className="source-note" target="_blank" rel="noreferrer" href="https://zh.wikisource.org/wiki/三國志/卷36#:~:text=吾極知曹公待我厚">{zh?'關羽的承諾':'Guan Yu’s promise to Zhang Liao'} · 三國志 卷三十六 ↗</a>}
      {duel==='yan'&&<a className="source-note" target="_blank" rel="noreferrer" href="https://zh.wikisource.org/wiki/三國志/卷36#:~:text=羽望見良麾蓋">{zh?'關羽斬顏良':'Guan Yu kills Yan Liang'} · 三國志 卷三十六 ↗</a>}
      {duel&&<a className="source-note" target="_blank" rel="noreferrer" href={'https://zh.wikisource.org/wiki/三國演義/第'+(duel==='yan'?'025回#:~:text=關公奮然上馬':'026回#:~:text=關公馬快')}>{zh?'小說中的描寫':'The novel’s account'} · 三國演義 {duel==='yan'?'第二十五回':'第二十六回'} ↗</a>}
      {volumes.map(v=><a key={v} className="source-note" target="_blank" rel="noreferrer" href={'https://zh.wikisource.org/wiki/三國志/卷'+v}>三國志 卷{v} ↗ </a>)}
      {guanYu&&<>
        <p>{zh?'《三國演義》第二十六回寫孫乾告訴關羽，劉備正在袁紹處，陳震又送來劉備的信。正史記載關羽早已向張遼表明去意，並未交代他何時得知劉備的下落。':'In the novel, Sun Qian tells Guan Yu where Liu Bei is, and Chen Zhen brings a letter. The historical biography records Guan Yu’s earlier promise to Zhang Liao but never says when he learned Liu Bei’s whereabouts.'}</p>
        <a className="source-note" target="_blank" rel="noreferrer" href="https://zh.wikisource.org/wiki/三國志/卷36#:~:text=羽盡封其所賜">{zh?'關羽傳':'Guan Yu’s biography'} · 三國志 卷三十六 ↗</a>
        <a className="source-note" target="_blank" rel="noreferrer" href="https://zh.wikisource.org/wiki/三國志/卷32#:~:text=關羽亡歸先主">{zh?'先主傳':'Liu Bei’s biography'} · 三國志 卷三十二 ↗</a>
        <a className="source-note" target="_blank" rel="noreferrer" href="https://zh.wikisource.org/wiki/三國演義/第026回#:~:text=近聞玄德公在袁紹處">{zh?'孫乾報信':'Sun Qian brings news'} · 三國演義 第二十六回 ↗</a>
      </>}
      {zhangHe&&<a className="source-note" target="_blank" rel="noreferrer" href="https://zh.wikisource.org/wiki/三國志/卷17#:~:text=郭圖曰">{zh?'張郃傳':'Zhang He’s biography'} · 三國志 卷十七 ↗</a>}
      {world.moment.clashes?.map(clash=><p key={clash.id} className="meeting">{clash.attackerLabel} ⚔ {clash.defenderLabel}</p>)}
    </details>
    <div data-force-panel="" data-reader="roster">
      <div className="force-head">{sides.map(side=><button key={side} data-side={side}
        aria-label={leaders[side]+' force details'} aria-expanded={request?.side===side || request?.side==='both'}
        onClick={()=>request?.side===side?onClose():onOpen(side)}>
        <strong>{leaders[side]}</strong>
        <span aria-hidden="true">{request?.side===side ? '−' : '+'}</span>
      </button>)}</div>
      {request && <div className="force-list">
        <header><strong>{request.side==='both'?(zh?'各軍':'All forces'):leaders[request.side]+(zh?'軍':'’s forces')}</strong>
          <button onClick={onClose} aria-label="Close force details">{zh?'關閉':'Close'} ×</button></header>
        <p>{zh?'本幕參戰將領與部隊':'Commanders and units in this scene.'}</p>
        {sides.filter(s=>request.side===s || request.side==='both').map(side=>
          <div key={side} data-side={side}>
            {request.side==='both' && <h4>{leaders[side]}</h4>}
            {bySide(side).sort((a,b)=>Number(b.id===request.unit)-Number(a.id===request.unit)).map(a=>{
              const path=world.activeRoutes.find(r=>r.id===a.routeId);
              return <button key={a.id} aria-pressed={request.unit===a.id} onClick={()=>onFocus(a.id)}>
                {a.commanderLabel.en.split(/, | & | \/ /).filter(hasPortrait).map(name=><Portrait key={name} name={name} role={a.name.en} fallback="general"/>)}
                <strong>{zh?a.commanderLabel.zh:a.commanderLabel.en} <small>{zh?'定位':'Locate'} ↗</small></strong>
                <span>{zh?a.name.zh:a.name.en} · {zh?detailZh[a.status]:a.status}</span>
                <span>{path && (zh?path.label.zh:path.label.en)+' → '}{zh?postZh[a.post!]:a.post}{a.strengthLabel && ' · '+(zh?detailZh[a.strengthLabel]:a.strengthLabel)}</span>
                <p>{zh?summaryZh[a.summary]:a.summary}</p>
              </button>
            })}
            <details className="campaign-roll">
              <summary>{zh?'全章':'Every section'} · {leaders[side]}</summary>
              <p>{zh?'依出場幕次列出將領和部隊。部分將領曾先後效力兩軍。':'Commanders and detachments by moment of appearance. Some served on both sides.'}</p>
              {campaign(side).map(([name,moments])=><div key={name}><span>{name}</span><span>{[...moments].join(' · ')}</span></div>)}
            </details>
          </div>)}
      </div>}
    </div>
  </section>;
}

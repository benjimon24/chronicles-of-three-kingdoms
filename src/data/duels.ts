// The panel for a famous general's victory over another. Ordinary deaths are left to the caption and the map.
// Keyed by shot index, from zero.
export interface Duel {
  winner:string; loser:string;
  /** Said of the winner, so the panel reads as a sentence. */
  verb:string; verbZh:string;
  /** A killed commander is struck through. A beaten one lives to fight on. */
  killed:boolean;
  /** Shows the slice for a killing that was not a fight, when the scene deserves it. */
  slice?:true;
  /** The blow opens the scene, and the armies move afterwards. Otherwise it closes the scene, once they have met. */
  first?:true;
}
export const DUEL_SECONDS=3;
export const duels:Record<number,Duel|undefined>={
  5:{winner:'Yuan Shao',loser:'Gongsun Zan',verb:'crushes',verbZh:'擊敗',killed:false},
  13:{winner:'Cao Cao',loser:'Liu Bei',verb:'crushes',verbZh:'擊敗',killed:false,first:true},
  24:{winner:'Guan Yu',loser:'Yan Liang',verb:'kills',verbZh:'斬',killed:true},
  29:{winner:'Guan Yu',loser:'Wen Chou',verb:'kills',verbZh:'斬',killed:true},
  36:{winner:'Yuan Shao',loser:'Cao Cao',verb:'beats',verbZh:'擊敗',killed:false},
};
const ease=(x:number)=>{const p=Math.max(0,Math.min(1,x));return 1-(1-p)**3};
/** 斬 means cut down in a fight, so the blade is shown. Other deaths (殺) get only the cross, unless the scene asks for a slice. */
export const isSliced=(duel:Duel)=>duel.killed&&(duel.verbZh==='斬'||!!duel.slice);
/**
 * Panel state from the film clock, so pausing and seeking always show the same picture.
 * A slice comes first: the blade crosses, the portrait parts, and only then is it crossed out.
 * `end` is the second at which it is gone again.
 */
export function duelFrame(elapsed:number,end:number,sliced=false) {
  const t=elapsed-(end-DUEL_SECONDS);
  const out=1-ease((t-(DUEL_SECONDS-.3))/.25);
  return {
    winner:ease(t/.3)*out, loser:ease((t-.2)/.3)*out,
    blade:sliced?Math.max(0,Math.min(1,(t-.65)/.35)):0,
    split:sliced?ease((t-.85)/.4):0,
    strike:ease((t-(sliced?1.45:.95))/.2), cross:ease((t-(sliced?1.7:1.2))/.2),
    flash:t<0?0:Math.max(0,.32*(1-t/.35)),
  };
}

import type {Film} from './film';

export const pieces = {
  peace: {en:'Dreaming of Peace', zh:'夢太平', src:'/audio/dreaming-of-peace.mp3'},
  lament: {en:'After the Fires', zh:'烽火餘哀', src:'/audio/after-the-fires.mp3'},
  march: {en:'Banners at Dawn', zh:'曉風旌旗', src:'/audio/banners-at-dawn.mp3'},
};
export type ScoreMode = 'auto' | 'original' | keyof typeof pieces;

// Each passage starts at the indicated story step. Neighbouring shots share a music clock.
export const cues: Record<string, {piece:keyof typeof pieces; from?:number; through?:number}> = {
  'yt-pg': {piece:'peace', from:6, through:13}, // Meeting Guan Yu through the oath and preparations
  'yt-ri': {piece:'march'},
  'dz-bl': {piece:'lament', from:2}, // Luoyang burns
  'dz-hl': {piece:'march'},
  'cc-fa': {piece:'lament', from:5},
  'cc-lx': {piece:'march'},
  'et-rc': {piece:'lament'}, // The emperor returns to ruins
  'et-lm': {piece:'peace'},
  'et-wc': {piece:'lament', from:7}, // Dian Wei's last stand and the toast to the dead
  'lb-dt': {piece:'lament'},
  'lb-pd': {piece:'peace'},
  'lb-sc': {piece:'lament', from:9},
  'sd-lt': {piece:'lament', from:3},
  'sd-sn': {piece:'peace', through:4},
  'sd-lz': {piece:'peace'},
  'sd-pp': {piece:'lament'},
  'sd-mi': {piece:'lament', from:4},
  'rc-al': {piece:'march', from:3, through:6},
  'rc-fi': {piece:'march', from:2, through:7},
  'rc-hr': {piece:'peace', from:3, through:6},
};

export function scoreAt(film:Film, index:number, mode:ScoreMode='auto') {
  const {moment,step}=film.shots[index];
  const cue=cues[moment.id];
  const original={src:film.sound.score, start:film.shotStart[index]};
  if (mode==='original') return original;
  if (mode!=='auto') return {src:pieces[mode].src, start:0};
  if (!cue || step.order<(cue.from??1) || step.order>(cue.through??Infinity)) return original;
  const first=film.shots.findIndex(s=>s.moment.id===moment.id && s.step.order===(cue.from??1));
  return {src:pieces[cue.piece].src, start:film.shotStart[index]-film.shotStart[first]};
}

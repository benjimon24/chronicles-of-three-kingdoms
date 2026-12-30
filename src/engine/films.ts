import {caoCaoFilm} from './caoCaoFilm';
import {dongZhuoFilm} from './dongZhuoFilm';
import type {Film} from './film';
import {guanduFilm} from './guanduFilm';
import {yellowTurbanFilm} from './yellowTurbanFilm';

export const films:Film[]=[yellowTurbanFilm,dongZhuoFilm,caoCaoFilm,guanduFilm];
/** The film for a chapter, if one has been made. */
export const filmOf=(chapterId:string)=>films.find(f=>f.chapter.id===chapterId);
export const filmWithMoment=(momentId:string)=>films.find(f=>f.chapter.moments.some(m=>m.id===momentId));

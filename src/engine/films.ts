import {dongZhuoFilm} from './dongZhuoFilm';
import type {Film} from './film';
import {guanduFilm} from './guanduFilm';

export const films:Film[]=[dongZhuoFilm,guanduFilm];
/** The film for a chapter, if one has been made. */
export const filmOf=(chapterId:string)=>films.find(f=>f.chapter.id===chapterId);
export const filmWithMoment=(momentId:string)=>films.find(f=>f.chapter.moments.some(m=>m.id===momentId));

// The shape of a picture description. The pictures are in scenes.ts and titleScenes.ts.
import type {Horse,PersonId,Weapon} from './cast';
export interface Figure {
  who:PersonId;
  /** Where they are in the frame and what face, body and each hand do. */
  does:string;
  /** Replaces their usual clothes. */
  wear?:string;
}
export interface Scene {
  light:'lamplight'|'daylight';
  /** The place, the hour and the mood. */
  place:string;
  people:Figure[];
  /** Everyone else, or a statement that nobody else is there. */
  others:string;
  /** Weapons in view. Anything not listed must not be there. */
  weapons?:Weapon[];
  horses?:Horse[];
  /** Other objects that have to be right. */
  things?:string;
  /** Camera and arrangement. */
  view:string;
  /** What to check before accepting the picture. */
  check:string[];
}
export const p=(who:PersonId,does:string,wear?:string):Figure=>({who,does,wear});

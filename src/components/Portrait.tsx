import {useState} from 'react';
import {defaults, fallbackPortrait, portraitFor} from '../data/portraitRoster';

interface PortraitProps {
  name:string;
  large?:boolean;
  role?:string;
  fallback?:keyof typeof defaults;
}

export function Portrait({name,large=false,role,fallback}:PortraitProps) {
  const [failed,setFailed]=useState<string>();
  const portrait=portraitFor(name);
  const src=portrait && failed!==portrait ? portrait : fallbackPortrait(/^(Lady |Consort )|’s mother$/.test(name)?'lady':role,fallback);
  // The adjacent name already identifies the person to screen readers.
  return <img alt="" src={src} loading="lazy" decoding="async"
    onError={src===portrait ? ()=>setFailed(src) : undefined}
    className={large?'portrait large':'portrait'} width={306} height={306}/>;
}

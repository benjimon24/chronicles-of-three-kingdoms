import {lazy,Suspense,useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {StartPage,type Entry} from './components/StartPage';
import './index.css';
import './chronicle.css';
import './start.css';

const loadAtlas=()=>import('./App.tsx');
const Atlas=lazy(loadAtlas);
const ATLAS='#atlas';

/** The start page and the atlas share one address. `#atlas` marks the atlas, so the Back button and reload work. */
function Root() {
  const [inAtlas,setInAtlas]=useState(()=>location.hash===ATLAS);
  const [entry,setEntry]=useState<Entry>();
  useEffect(()=>{
    const follow=()=>setInAtlas(location.hash===ATLAS);
    window.addEventListener('popstate',follow);
    // Fetch the atlas while the reader is on the start page, so it opens at once.
    void loadAtlas().catch(()=>{/* It is fetched again on demand. */});
    return ()=>window.removeEventListener('popstate',follow);
  },[]);
  const go=(hash:string,next?:Entry)=>{
    history.pushState(null,'',hash||location.pathname+location.search);
    setEntry(next);
    setInAtlas(hash===ATLAS);
  };
  if(!inAtlas)return <StartPage onStart={next=>go(ATLAS,next)}/>;
  return <Suspense fallback={<div className="start-page"/>}><Atlas entry={entry} onLeave={()=>go('')}/></Suspense>;
}

createRoot(document.getElementById('root')!).render(<Root/>);

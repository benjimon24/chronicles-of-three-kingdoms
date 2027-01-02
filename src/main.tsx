import {lazy,Suspense,useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {StartPage,type Entry} from './components/StartPage';
import {saved} from './data/reader';
import './index.css';
import './chronicle.css';
import './start.css';

const loadAtlas=()=>import('./App.tsx');
const Atlas=lazy(()=>loadAtlas().catch(error=>{
  console.error('Atlas failed to load',error);
  return {default:AtlasLoadError};
}));
const ATLAS='#atlas';

function AtlasLoadError() {
  const zh=saved('zh',false);
  // Reload the document to clear the browser's cached failed module request.
  return <main className="start-page" lang={zh?'zh-Hant':'en'}>
    <div className="start-text">
      <p role="alert">{zh?'地圖載入失敗。':'The atlas couldn’t load.'}</p>
      <div className="start-actions">
        <button className="start-play" onClick={()=>location.reload()}>{zh?'重新載入':'Reload atlas'}</button>
        <button className="start-browse" onClick={()=>location.replace(location.pathname+location.search)}>{zh?'返回首頁':'Back to start'}</button>
      </div>
    </div>
  </main>;
}

/** The start page and the atlas share one address. `#atlas` marks the atlas, so the Back button and reload work. */
function Root() {
  const [inAtlas,setInAtlas]=useState(()=>location.hash===ATLAS);
  const [entry,setEntry]=useState<Entry>();
  useEffect(()=>{
    const follow=()=>setInAtlas(location.hash===ATLAS);
    window.addEventListener('popstate',follow);
    // Preload only on the cover. Direct visits to #atlas already load it through React.
    if(location.hash!==ATLAS)void loadAtlas().catch(()=>{/* Atlas handles load failures on entry. */});
    return ()=>window.removeEventListener('popstate',follow);
  },[]);
  const go=(hash:string,next?:Entry)=>{
    history.pushState(null,'',hash||location.pathname+location.search);
    setEntry(next);
    setInAtlas(hash===ATLAS);
  };
  if(!inAtlas)return <StartPage onStart={next=>go(ATLAS,next)}/>;
  return <Suspense fallback={<div className="start-page"><div className="start-text">
    <p role="status">{saved('zh',false)?'正在載入地圖…':'Loading atlas…'}</p>
  </div></div>}><Atlas entry={entry} onLeave={()=>go('')}/></Suspense>;
}

createRoot(document.getElementById('root')!).render(<Root/>);

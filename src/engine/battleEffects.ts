import {interpolatePointAlongArc} from '../geo/geometry';
import {movementProgress,places} from '../data/guanduScenes';
import { sliceArcByProgress } from '../geo/geometry';
import type { Map } from 'maplibre-gl';
import { guandu,travel } from './guanduFilm';
import type { Playback } from './usePlayback';

// One effect for each shot, in film order. Use the film clock so seeking is deterministic.
const cues = [
  '', '', '', 'dust', '',
  'smoke', '', '', '', '',
  'dust', '', 'dust', 'rout', 'dust',
  'dust','water','dust','','water',
  '','','','relief','clash',
  'water','dust','','dust','clash',
  'dust', '', '', '', '',
  '','dust','stones','dust','',
  'dust','dusk','messenger','','dusk',
  'dusk','dusk','raid','clash','smoke',
  '', '', 'siege','fire','surrender',
  'water','', 'dust','','',
];

export function battleEffects(map: Map, playback: Playback, routes: {route:{kind:string};fullCoords:[number,number][]}[]) {
  const { shot, index:beat } = playback;
  if (!shot || beat === null || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cue=cues[beat];
  if(!cue)return;
  const retreats=routes.filter(r=>r.route.kind==='retreat');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  canvas.setAttribute('aria-hidden','true');
  map.getCanvas().after(canvas);
  const seed = (i:number) => (Math.sin(i * 173.19) * 43758.5453 % 1 + 1) % 1;
  const night = ['dusk','messenger','raid'].includes(cue);
  const water: Record<number,[number,number]> = {
    16:[114.625,35.63],19:[114.22,35.275],25:[114.54,35.562],55:[114.11,35.21]
  };
  const fallback = water[beat] ?? ([48,49,53].includes(beat) ? places.Wuchao : beat===52?places['Guandu walls']:shot.step.focusCoord!);
  let frame = 0;
  function draw() {
    const t = playback.elapsed();
    const {clientWidth:w,clientHeight:h} = map.getCanvas();
    const scale = Math.min(devicePixelRatio,2);
    if (canvas.width !== Math.round(w*scale) || canvas.height !== Math.round(h*scale)) {
      canvas.width = Math.round(w*scale);
      canvas.height = Math.round(h*scale);
    }
    ctx!.setTransform(scale,0,0,scale,0,0);
    ctx!.clearRect(0,0,w,h);
    const c = ctx!;
    c.globalAlpha = Math.min(1,t*3,Math.max(0,(shot!.seconds-t)*3));
    if (night) {
      const shade = c.createRadialGradient(w/2,h/2,0,w/2,h/2,w*.64);
      shade.addColorStop(0,'#11133326');
      shade.addColorStop(1,'#060724aa');
      c.fillStyle = shade;
      c.fillRect(0,0,w,h);
    }
    for (const {fullCoords} of retreats) {
      const progress = travel(shot!,t);
      const path = sliceArcByProgress(fullCoords,progress);
      c.save();
      c.beginPath();
      path.forEach((coord,i)=>{
        const p = map.project(coord);
        if (i) c.lineTo(p.x,p.y);
        else c.moveTo(p.x,p.y);
      });
      c.strokeStyle='#381818';
      c.lineWidth=4;
      c.stroke();
      c.strokeStyle='#ffc18a';
      c.lineWidth=2.5;
      c.setLineDash([9,7]);
      c.lineDashOffset=-t*28;
      c.stroke();
      c.restore();
    }
    if (beat===41 || beat===42) {
      c.save();
      c.strokeStyle='#b6d8ee55';
      c.beginPath();
      for(let i=0;i<110;i++) {
        const x=seed(i)*w, y=(seed(i+123)*h+t*330)%h;
        c.moveTo(x,y); c.lineTo(x-3,y+10);
      }
      c.stroke();
      c.restore();
    }
    const progress=travel(shot!,t);
    const primary=routes[0]?.fullCoords;
    const follow=primary?.length && !['water','siege','stones','clash'].includes(cue);
    const anchor=follow ? interpolatePointAlongArc(primary,movementProgress(shot!.step.routeId!,progress)).point : fallback;
    if(shot!.step.routeId && cue==='clash')c.globalAlpha*=Math.max(0,(progress-.85)/.15);
    const {x,y} = map.project(anchor as [number,number]);
    c.translate(x,y);
    if(cue==="fire") c.translate(0,-32);
    // Align dust and torchlight to the actual direction of travel on the map.
    const route = shot!.moment.steps?.length && shot!.step.routeId
      ? guandu.routes.find(r=>r.id===shot!.step.routeId) : undefined;
    if (route && !['water','siege','clash','stones'].includes(cue)) {
      const from = map.project(route.waypoints[0]);
      const to = map.project(route.waypoints.at(-1)!);
      c.rotate(Math.atan2(to.y-from.y,to.x-from.x));
    }
    function disc(dx:number,dy:number,r:number,color:string) {
      c.fillStyle = color;
      c.beginPath();
      c.arc(dx,dy,r,0,Math.PI*2);
      c.fill();
    }
    for (let i=0;i<48;i++) {
      const a = seed(i+1), b = seed(i+98);
      const p = (t*(.26+a*.22)+b)%1;
      c.save();
      c.globalAlpha *= Math.sin(Math.PI*p);
      if (cue === 'water') {
        if (i<9) {
          c.strokeStyle = '#b4e5f5a8';
          c.beginPath();
          c.ellipse((a-.5)*70,(.5-a)*72,4+30*p,2+13*p,-.65,0,Math.PI*2);
          c.stroke();
        }
      } else if (['fire','smoke','embers'].includes(cue)) {
        const dx = (a-.5)*70+p*p*55, dy = -p*(60+b*80);
        if (i%3===0 && cue!=='embers') disc(dx,dy,8+p*20,'#231d21a0');
        else if (cue!=='smoke') {
          c.shadowBlur = 10;
          c.shadowColor = '#ff5300';
          disc(dx+Math.sin(t*5+i)*5,dy,1+(1-p)**4*(cue==='fire'?11:2),a>.5?'#ff8a32':'#ffdc77');
        }
      } else if (cue==='stones' || cue==='siege') {
        if (i<6) {
          const dx = (p-.5)*124, dy = (a-.5)*72;
          disc(dx,dy,3,'#20131290');
          c.strokeStyle = '#efc48499';
          c.beginPath();
          for(let j=0;j<=8;j++){
            const q = Math.max(0,p-j*.012);
            c.lineTo((q-.5)*124,dy-q*(1-q)*190);
          }
          c.stroke();
          disc(dx,dy-p*(1-p)*190,cue==='stones'?4:1.6,'#fbd291');
        }
      } else if (cue==='clash') {
        const r = ((t*.88)%1)**.6*(38+55*b);
        c.rotate(a*6.28);
        c.fillStyle = '#ffda91';
        c.fillRect(r,0,8*(1-r/100),1.8);
      } else {
        const side = !route && cue==='west' ? -1 : 1;
        const dx = side*(p-.5)*168;
        const dy = (a-.5)*(cue==='rout'?180*p:52);
        if (cue==='dust' || cue==='dusk' || i>=18) disc(dx,dy,1+a*8,night?'#f9c78620':'#dec3982c');
        else if (cue!=='messenger' || i===0) {
          c.shadowBlur = 6;
          c.shadowColor = '#ffca66';
          disc(dx,dy,2.2,cue==='surrender'?'#fff':cue==='relief'?'#89cbff':'#ffcf69');
        }
      }
      c.restore();
    }
    if (playback.playing) frame = requestAnimationFrame(draw);
  }
  draw();
  if (!playback.playing) map.on('move',draw);
  return () => { map.off('move',draw); cancelAnimationFrame(frame); canvas.remove(); };
}

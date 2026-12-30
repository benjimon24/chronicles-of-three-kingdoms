// Scenery is part of the ground, not a set of symbols. It is seen from above and lit from the northwest
// like the hillshade, in the map's own earth tones, with no outlines.
type Ctx=CanvasRenderingContext2D;
const shade='rgba(38,25,16,.42)';
const jitter=(n:number)=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};

function mounded(ctx:Ctx,x:number,y:number,rx:number,ry:number,light:string,dark:string) {
  ctx.fillStyle=shade;
  ctx.beginPath();ctx.ellipse(x+rx*.3,y+ry*.36,rx,ry,0,0,7);ctx.fill();
  const g=ctx.createRadialGradient(x-rx*.45,y-ry*.5,0,x,y,Math.max(rx,ry)*1.15);
  g.addColorStop(0,light);g.addColorStop(1,dark);
  ctx.fillStyle=g;
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();
}
/** A pitched roof or tent: the slope facing the light is pale, the other dark. */
function pitched(ctx:Ctx,x:number,y:number,w:number,h:number,turn:number,light:string,dark:string) {
  ctx.save();
  ctx.translate(x,y);
  ctx.fillStyle=shade;
  ctx.save();ctx.translate(.7,.9);ctx.rotate(turn);ctx.fillRect(-w/2,-h/2,w,h);ctx.restore();
  ctx.rotate(turn);
  ctx.fillStyle=light;ctx.fillRect(-w/2,-h/2,w,h/2);
  ctx.fillStyle=dark;ctx.fillRect(-w/2,0,w,h/2);
  ctx.restore();
}
const drawings:Record<string,(ctx:Ctx)=>void>={
  trees(ctx){
    // Many small crowns in a loose grove. Shadows go down first, so the canopy reads as one mass.
    const crowns=Array.from({length:30},(_,i)=>{
      const a=jitter(i)*6.283,r=Math.sqrt(jitter(i+40));
      return {x:16+10*r*Math.cos(a),y:16+5.5*r*Math.sin(a),s:.9+.8*jitter(i+80)};
    }).sort((a,b)=>a.y-b.y);
    ctx.fillStyle='rgba(38,25,16,.3)';
    for(const {x,y,s} of crowns){ctx.beginPath();ctx.arc(x+.7,y+.9,s,0,7);ctx.fill()}
    for(const {x,y,s} of crowns){
      ctx.fillStyle='#5F694A';ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fill();
      ctx.fillStyle='#838B63';ctx.beginPath();ctx.arc(x-s*.28,y-s*.3,s*.55,0,7);ctx.fill();
    }
  },
  village(ctx){
    for(const [x,y,w,t] of [[12,13,4.2,.2],[17.5,11.5,3.6,-.15],[20.5,15.5,4,1.3],[14,18,3.8,-.3],[18.5,19.5,3.4,.25]])
      pitched(ctx,x,y,w,2.5,t,'#C9AD80','#7E6546');
  },
  dune(ctx){
    // A crescent: a long pale windward slope and a dark hollow behind it.
    const g=ctx.createLinearGradient(6,9,24,24);
    g.addColorStop(0,'rgba(233,211,161,0)');g.addColorStop(.55,'rgba(233,211,161,.85)');g.addColorStop(1,'rgba(212,182,126,.9)');
    ctx.fillStyle=shade;
    ctx.beginPath();ctx.moveTo(4,21);ctx.quadraticCurveTo(17,31,29,15);ctx.quadraticCurveTo(19,21,4,21);ctx.fill();
    ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(4,21);ctx.quadraticCurveTo(9,8,29,15);ctx.quadraticCurveTo(20,25,4,21);ctx.fill();
  },
  walls(ctx){
    // A walled county seat in plan, with a gate in each side.
    ctx.fillStyle='rgba(201,173,128,.3)';ctx.fillRect(9,9,14,14);
    const side=(x:number,y:number,w:number,h:number,c:string)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
    side(9.8,9.8,14.6,14.6,'rgba(38,25,16,.16)');
    for(const [a,b] of [[8,14.8],[17.2,24]]){
      side(a,8,b-a,1.7,'#DCC396');side(8,a,1.7,b-a,'#DCC396');
      side(a,22.3,b-a,1.7,'#8A7050');side(22.3,a,1.7,b-a,'#8A7050');
    }
    for(const [x,y,t] of [[13,13.5,0],[18.5,13,.1],[13.5,18.5,-.1],[18.8,18.6,0]])pitched(ctx,x,y,3,2,t,'#C9AD80','#7E6546');
  },
  tent(ctx){
    for(const [x,y,t] of [[10,11,.1],[16,10.5,-.1],[22,11.5,.12],[10.5,16.5,-.08],[16.5,16,.06],[22,17,-.1],[11,22,.1],[17,21.7,-.05]])
      pitched(ctx,x,y,3.8,2.9,t,'#EADBB6','#A48D66');
  },
  mound(ctx){mounded(ctx,16,16,11,5.6,'#CDB07A','#77593A')},
  tower(ctx){
    ctx.fillStyle=shade;
    ctx.beginPath();ctx.moveTo(12,19);ctx.lineTo(19,12);ctx.lineTo(27,21);ctx.lineTo(21,27);ctx.fill();
    pitched(ctx,15.5,15.5,7.4,7.4,0,'#D3B27C','#84633D');
  },
  wagon(ctx){
    for(const [x,y,t] of [[11,13,.3],[17,15,.35],[23,17,.3]])pitched(ctx,x,y,4,2.6,t,'#E3CD98','#9A7B4C');
  },
};
export const terrainIcons=Object.keys(drawings);
function paint(size:number,units:number,draw:(ctx:Ctx)=>void):ImageData {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d');
  if(!ctx)return new ImageData(size,size);
  ctx.scale(size/units,size/units);
  draw(ctx);
  return ctx.getImageData(0,0,size,size);
}
export const createTerrainImage=(name:string,size=128)=>paint(size,32,drawings[name]);
/** Short, uneven strokes on a repeating square. Strokes that cross an edge continue on the far side. */
const strokes=(size:number,count:number,draw:(i:number)=>{color:string;width:number;w:number;h:number})=>paint(size,96,ctx=>{
  ctx.lineCap='round';
  for(let i=0;i<count;i++){
    const x=96*jitter(i+200),y=96*jitter(i+500),{color,width,w,h}=draw(i);
    ctx.strokeStyle=color;ctx.lineWidth=width;
    for(const dx of [-96,0,96])for(const dy of [-96,0,96]){
      ctx.beginPath();ctx.moveTo(x+dx,y+dy);ctx.lineTo(x+dx+w,y+dy+h);ctx.stroke();
    }
  }
});
/** Wetland: broken water lines, as on engraved maps. */
export const createMarshPattern=(size=192)=>strokes(size,46,i=>
  ({color:'rgba(206,226,196,'+(.2+.25*jitter(i+7)).toFixed(2)+')',width:.8,w:3+6*jitter(i+3),h:0}));
/** Plowed land: faint furrows, all running one way. */
export const createFieldPattern=(size=192)=>strokes(size,150,i=>{
  const long=6+10*jitter(i+3);
  const color=jitter(i+5)>.5?'rgba(231,212,160,.2)':'rgba(48,38,22,.17)';
  return {color,width:.9,w:long,h:-long*.12};
});

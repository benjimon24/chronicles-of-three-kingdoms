import assert from 'node:assert/strict';
import test from 'node:test';
import {caoCaoFilm} from './caoCaoFilm';
import {dongZhuoFilm} from './dongZhuoFilm';
import {emperorTigersFilm} from './emperorTigersFilm';
import {fallOfLuBuFilm} from './fallOfLuBuFilm';
import {cameraFrame,cameraMove,travel} from './film';
import {guanduFilm} from './guanduFilm';
import {redCliffsFilm} from './redCliffsFilm';
import {sleepingDragonFilm} from './sleepingDragonFilm';
import {atStoryStep,resolveWorldState} from './worldEngine';
import {yellowTurbanFilm} from './yellowTurbanFilm';

// Sizes measured in the browser on a 1280 px wide map.
const width=1280,height=650,key={right:225,bottom:160},card={left:915,bottom:490},panel={height:127,left:150,right:1130};

test('no flag is hidden behind the map key, an introduction card or the story panels',()=>{
  const y=(lat:number)=>Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI);
  for(const film of [yellowTurbanFilm,dongZhuoFilm,caoCaoFilm,emperorTigersFilm,fallOfLuBuFilm,sleepingDragonFilm,redCliffsFilm])film.shots.forEach((s,i)=>{
    const f=cameraFrame(s,width,height),scale=512*2**f.zoom;
    // Up to two older panels stay above the newest one.
    const stacked=s.talk===undefined?1:Math.min(3,i-s.talk+1);
    for(const a of atStoryStep(resolveWorldState(film.chapter.id,s.moment.id),s.step.order).activeArmies){
      const px=width/2+f.offset[0]+(a.position[0]-f.center[0])/360*scale;
      const py=height/2+f.offset[1]-(y(a.position[1])-y(f.center[1]))*scale;
      const where=`${s.step.label}: ${a.id} at ${px.toFixed(0)}, ${py.toFixed(0)}`;
      assert.ok(px>key.right||py>key.bottom,where+' is under the map key');
      if(s.introduction)assert.ok(px<card.left||py>card.bottom,where+' is behind the introduction card');
      assert.ok(py<height-20-stacked*panel.height||px<panel.left||px>panel.right,where+' is behind the panels');
    }
  });
});

test('a section that begins somewhere new starts wide and zooms in before anyone moves',()=>{
  for(const film of [yellowTurbanFilm,dongZhuoFilm,guanduFilm,caoCaoFilm,emperorTigersFilm,fallOfLuBuFilm,sleepingDragonFilm,redCliffsFilm]){
    film.shots.forEach((s,i)=>{
      if(!s.intro||s.illustration)return;
      const close=cameraFrame(s,width,height).zoom, name=s.moment.title.en;
      if(!s.opening){
        // It is wide enough already, or the last section ended here.
        const move=i?cameraMove(film.shots[i-1],s):undefined;
        assert.ok(close<6.2||move&&move.screens<.35&&move.zoom<1.5,name+' jumps without showing where');
        return;
      }
      assert.ok(s.opening.from>=s.intro,name+' zooms behind the title card');
      assert.ok(cameraFrame(s.opening,width,height).zoom<=close-.9,name);
      assert.equal(travel(s,s.opening.to),0,name);
      assert.ok(s.seconds-s.opening.to>3,name+' leaves no time for the scene');
    });
  }
});

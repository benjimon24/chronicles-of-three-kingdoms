import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {films} from './films';
import {cues, pieces, scoreAt} from './score';

test('the new scene music is playable and begins at the first shot of its passage',()=>{
  const reached = new Set<string>();
  for(const film of films) {
    for(const [index,shot] of film.shots.entries()) {
      const music=scoreAt(film,index);
      assert.deepEqual(scoreAt(film,index,'original'),{src:film.sound.score,start:film.shotStart[index]});
      if (music.src===film.sound.score) continue;
      assert.ok(!film.sound.battleStart,'Keep the timed Guandu mix intact');
      const id=shot.moment.id;
      if(!reached.has(id)) {
        assert.equal(shot.step.order,cues[id].from??1,id);
        assert.equal(music.start,0,id);
        reached.add(id);
      } else {
        const prev=scoreAt(film,index-1);
        assert.ok(Math.abs(music.start-prev.start-film.shots[index-1].seconds)<.01,id);
      }
    }
  }
  assert.deepEqual([...reached].sort(),Object.keys(cues).sort());
  for(const piece of Object.values(pieces)){
    const file=readFileSync('public'+piece.src);
    assert.ok(file.length>100000 && file.indexOf('Xing')>0,piece.en);
  }
});

test('the peach garden cue yields to the chapter score when fighting starts',()=>{
  const film=films[0];
  const at=(order:number)=>film.shots.findIndex(s=>s.moment.id==='yt-pg'&&s.step.order===order);
  assert.equal(scoreAt(film,at(5)).src,film.sound.score);
  assert.equal(scoreAt(film,at(6)).src,pieces.peace.src);
  assert.equal(scoreAt(film,at(14)).src,film.sound.score);
  assert.equal(scoreAt(film,at(14),'lament').src,pieces.lament.src);
});

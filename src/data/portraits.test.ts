import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {portraitSheets,portraitStyle} from './portraits';

test('every portrait sheet has its image, fits its grid and names each person once',()=>{
  for(const s of portraitSheets){
    assert.ok(existsSync('public'+s.src),s.src+' is missing');
    assert.ok(s.names.length<=s.columns*s.rows,s.src+' names more people than it has cells');
  }
  const names=portraitSheets.flatMap(s=>s.names);
  assert.equal(new Set(names).size,names.length);
});

test('a portrait shows its own cell, on whichever sheet it was painted',()=>{
  assert.equal(portraitStyle('Cao Cao')?.backgroundPosition,'0% 0%');
  assert.equal(portraitStyle('Guo Jia')?.backgroundPosition,'100% 100%');
  const second={src:'/assets/second.png',columns:3,rows:2,names:['A','B','C','D','E']};
  assert.deepEqual(portraitStyle('E',[...portraitSheets,second]),
    {backgroundImage:"url('/assets/second.png')",backgroundSize:'300% 200%',backgroundPosition:'50% 100%'});
});

test('someone without a painted face has no portrait, so the name seal is used',()=>{
  assert.equal(portraitStyle('Zu Mao'),undefined);
});

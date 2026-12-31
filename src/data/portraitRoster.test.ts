import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {portraits, roster} from './portraitRoster';

test('every atlas entry has its own square portrait PNG',()=>{
  assert.equal(portraits.size, roster.length);
  const seen=new Set<string>();
  for(const [name, path] of portraits){
    const png=readFileSync('public'+path);
    assert.equal(png.toString('ascii',1,4),'PNG',name);
    assert.equal(png.readUInt32BE(16),png.readUInt32BE(20),name);
    assert.ok(png.readUInt32BE(16)>=300,name);
    const digest=createHash('sha256').update(png).digest('hex');
    assert.ok(!seen.has(digest),name);
    seen.add(digest);
  }
});

import {castGroups} from './openingCast';
import {defaults, fallbackPortrait} from './portraitRoster';

test('opening chapter filters resolve to portraits',()=>{
  for(const group of castGroups) {
    for(const member of group.members) assert.ok(portraits.has(member),member);
  }
});

test('unillustrated characters get distinct role silhouettes',()=>{
  assert.equal(fallbackPortrait('Adviser','general'),defaults.advisor);
  assert.equal(fallbackPortrait('Advisor'),defaults.advisor);
  assert.equal(fallbackPortrait('謀士'),defaults.advisor);
  assert.equal(fallbackPortrait('Cavalry commander'),defaults.general);
  assert.equal(fallbackPortrait('Vanguard','general'),defaults.general);
  const files=Object.values(defaults).map(path=>readFileSync('public'+path));
  assert.equal(new Set(files.map(file=>createHash('sha256').update(file).digest('hex'))).size,4);
});

import {officerNames} from './expandedCast';

test('all 94 playable DW9 officers have separate portraits including the Shu Zhang Bao',()=>{
  const group=castGroups.find(g=>g.en.startsWith('Dynasty Warriors'))!;
  assert.equal(group.members.size,94);
  assert.equal(officerNames.get('Zhang Bao (Shu)'),'Zhang Bao');
  assert.ok(!group.members.has('Zhang Bao'));
  const paths=[...group.members].map(name=>portraits.get(name));
  assert.ok(paths.every(Boolean));
  assert.equal(new Set(paths).size,94);
});

import {films} from '../engine/films';
import {portraitFor} from './portraitRoster';
import {storyScenes} from './storyScenes';
import {leaderOf} from '../components/armyIcons';

test('no additional speakers, duelists or map commanders are missing portraits',()=>{
  const missing=new Set<string>();
  const check=(name:string)=>{if(!portraitFor(name))missing.add(name)};
  assert.equal(portraitFor('Lady Zhen'),portraits.get('Zhen Ji'));
  assert.equal(portraitFor('Lu Bu’s daughter'),portraits.get('Lu Lingqi'));
  const groups=new Set(['Lü Boshe’s household','The rebels','The people of Xu']);
  for(const {shots} of films)for(const shot of shots){
    const names=shot.cast.map(c=>c.name);
    if(shot.duel)names.push(shot.duel.winner,shot.duel.loser);
    for(const name of names)if(!groups.has(name))check(name);
  }
  for(const scene of Object.values(storyScenes).flat())for(const army of scene.armies){
    const leader=leaderOf(army.commanderLabel);
    if(leader)check(leader.en);
  }
  const backlog=readFileSync('docs/pictures/missing-portraits.txt','utf8').trim().split(/\r?\n/);
  assert.deepEqual([...missing].sort(),backlog);
});

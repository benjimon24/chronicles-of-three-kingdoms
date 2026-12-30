import test from 'node:test';
import assert from 'node:assert/strict';
import {CHARACTERS} from './characters';
import {biographiesZh,relationsZh,titlesZh} from './biographiesZh';
import {profileZh,postZh,summaryZh,detailZh} from './fieldZh';
import {guanduScenes} from './guanduScenes';
import {campaignState} from '../engine/campaignState';

test('all profiles have Chinese biographies, roles and relationships',()=>{
  for(const c of CHARACTERS){
    for(const value of [profileZh[c.id],biographiesZh[c.id],...c.affiliations.map(a=>titlesZh[a.title]),...c.relationships.map(r=>relationsZh[r.label])]){
      assert.match(value,/\p{Script=Han}/u,c.id);
    }
  }
});

test('all Guandu troops, posts and route labels have translations',()=>{
  for(const scene of Object.values(guanduScenes).flat()){
    for(const a of scene.armies){
      for(const text of [a.name.zh,postZh[a.post!],detailZh[a.status],summaryZh[a.summary]]) assert.ok(text,a.id);
      if(a.strengthLabel)assert.ok(detailZh[a.strengthLabel]);
    }
    for(const route of scene.routes) assert.ok(route.label.zh,route.id);
  }
});

test('supply loss, rout and occupation are distinct, including on rewind',()=>{
  assert.equal(campaignState(35).camp,null);
  assert.equal(campaignState(36).camp,'yuan');
  assert.equal(campaignState(39).supply,false);
  assert.equal(campaignState(40).supply,true);
  assert.equal(campaignState(52).burned,false);
  assert.equal(campaignState(53).burned,true);
  assert.equal(campaignState(54).camp,'yuan');
  assert.equal(campaignState(55).advance,null);
  assert.equal(campaignState(56).camp,'abandoned');
  assert.equal(campaignState(57).camp,'cao');
  assert.equal(campaignState(53).camp,'yuan');
});

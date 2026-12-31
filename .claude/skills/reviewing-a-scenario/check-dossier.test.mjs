// Run with: node --test .claude/skills/reviewing-a-scenario/check-dossier.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {check,quoteIsWordForWord,unmarkedSpeech} from './check-dossier.mjs';

test('finds direct speech without quotation marks',()=>{
  for(const t of [
    'I made you my guest, and this is my thanks? shouts Cao Cao.',
    'Tao Qian is innocent, says Chen Gong. He asks for mercy.',
    '“I have no luck, and you all pay for it,” says Liu Bei. Go and find you a better lord.',
    'Do not chase, warns Jia Xu.',
    'Run! cry the servants.',
    'Guo Jia says: do Liu Bei a favor.',
    'Turn back, he screams!',
  ])assert.notDeepEqual(unmarkedSpeech(t,'en'),[],t);
  for(const t of ['曹操罵道：我待你為上賓，你為何忘恩負義？','劉備歎道：「備之命窘。」你們何不另投明主？','陳宮說：聽聞劉備新領徐州，可去投奔。'])
    assert.notDeepEqual(unmarkedSpeech(t,'zh'),[],t);
});

test('accepts marked speech, reported speech and narration',()=>{
  for(const t of [
    '“I made you my guest, and this is my thanks?” shouts Cao Cao.',
    '“He has few men,” says Xun Yu, “but if I hide, he will act.”',
    'Ju Shou tells him to wait. Yuan Shao says no.',
    'He asks who that was, and Yang Feng tells him.',
    'Cao Cao has two worries: Liu Bei holds Xu Province, and Lu Bu is close by.',
  ])assert.deepEqual(unmarkedSpeech(t,'en'),[],t);
  for(const t of ['曹操罵道：「我待你為上賓，你為何忘恩負義？」','沮授勸他緩進，袁紹不聽。','曹操有兩塊心病：劉備據有徐州，呂布近在小沛。'])
    assert.deepEqual(unmarkedSpeech(t,'zh'),[],t);
});

test('checks a famous line word for word beside our own dialogue',()=>{
  const quote='I have no luck, and you all pay for it.';
  assert.ok(quoteIsWordForWord('“I have no luck, and you all pay for it,” says Liu Bei. “Go and find a better lord.”',quote,'en'));
  assert.ok(quoteIsWordForWord('“I have no luck,” says Liu Bei, “and you all pay for it.”',quote,'en'));
  assert.ok(!quoteIsWordForWord('“I am unlucky, and you all suffer,” says Liu Bei. “Go!”',quote,'en'));
  assert.ok(!quoteIsWordForWord('“And you all pay for it: I have no luck,” says Liu Bei.',quote,'en'));
  assert.ok(quoteIsWordForWord('劉備歎道：「備之命窘，累及諸君。」又說：「你們何不另投明主？」','備之命窘，累及諸君。','zh'));
  assert.ok(quoteIsWordForWord('劉備歎道：「備之命窘，累及諸君。你們何不另投明主？」','備之命窘，累及諸君。','zh'));
  assert.ok(!quoteIsWordForWord('劉備歎道：「備之命苦，累及諸君。你們何不另投明主？」','備之命窘，累及諸君。','zh'));
  assert.ok(!quoteIsWordForWord('劉備歎道：「備之命苦，累及諸君。」','備之命窘，累及諸君。','zh'));
});

test('our own dialogue may be in quotation marks without a quoteId',()=>{
  const shot={id:'a-1',caption:{en:'“Go!” says Liu Bei.',zh:'劉備說：「走！」'},eventIds:[],seconds:6,label:{en:'Liu Bei leaves',zh:'劉備離開'}};
  const {errors,warnings}=check({moments:[{id:'a',order:1,title:{en:'A',zh:'甲'},cast:[],shots:[shot]}]});
  assert.deepEqual([...errors,...warnings].filter(x=>/quotation|in marks/.test(x)),[]);
});

test('marks must come in pairs',()=>{
  const shot={id:'a-1',caption:{en:'“Go! says Liu Bei.',zh:'劉備說：「走！」'},eventIds:[],seconds:6,label:{en:'Liu Bei leaves',zh:'劉備離開'}};
  const {errors}=check({moments:[{id:'a',order:1,title:{en:'A',zh:'甲'},cast:[],shots:[shot]}]});
  assert.ok(errors.some(x=>/not closed/.test(x)));
});

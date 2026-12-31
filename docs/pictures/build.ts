// Writes the ready-to-paste prompts in this folder from cast.ts, scenes.ts and the app's own captions.
// Run: npx tsx docs/pictures/build.ts
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {films} from '../../src/engine/films';
import {scenePaintings,sectionPaintings,srcOf} from '../../src/data/paintings';
import {stories} from '../../src/data/storyScenes';
import {horses,people,weapons,type Person,type PersonId} from './cast';
import {fixes} from './fixes';
import type {Scene} from './scene';
import {scenes} from './scenes';

const refs='docs/pictures/references/';
export const cardOf=(id:string)=>refs+'card-'+id+'.png';
const cast=people as Record<PersonId,Person>;
const cap=(s:string)=>s[0].toUpperCase()+s.slice(1);
const block=(text:string)=>'```text\n'+text+'\n```';
const note='<!-- Written by docs/pictures/build.ts. Change cast.ts, scenes.ts, titleScenes.ts or fixes.ts instead, then run it again. -->\n\n';

const style='semi-realistic Chinese ink-and-color painting on woven silk: firm dark ink outlines, flat areas of color with light shading, visible silk texture, a few strong colors, one clear light source. Not a photograph, not 3D, not anime';
const period='China around the year 200, late Han dynasty. Cross-collared robes, scale armor, topknots, timber halls with gray tile roofs. People sit or kneel on floor mats or low couches. No chairs, no later Qing hairstyles, no Japanese armor, no guns';
const body='Life drawing proportions. Standing adults measure about seven and a half heads tall. Preserve differences in build while keeping limbs long, heads in scale and shoulders natural under armor. A heavy or powerful man is wide, not short: his legs are still half his height. Every person has two arms, two hands with five fingers each, and two legs. Every horse has four legs';

function prompt(s:Scene,wrong:readonly string[]=[]){
  const attached=[
    {file:refs+`style-${s.light}.png`,use:'the painting style only. Do not copy its people, objects or layout'},
    ...s.people.flatMap(({who})=>{
      const {card,face,name,weapon}=cast[who],file=card?cardOf(who):face,armed=weapon&&s.weapons?.includes(weapon);
      return file?[{file,use:name+'’s '+(!card?'face':armed?'face and weapon':'face')+'. Paint exactly this person'+(armed?' and this weapon':'')
        +'. Take the clothes from the text below'+(card&&weapon&&!armed?', and leave out the weapon on the card':'')}]:[];
    }),
    ...s.horses?.includes('redHare')?[{file:cardOf('red-hare'),use:'the horse Red Hare'}]:[],
  ];
  const objects=[...s.weapons?.map(w=>cap(weapons[w])+'.')??[],...s.horses?.map(h=>horses[h]+'.')??[],...s.things?[s.things]:[]];
  const text=[
    'Paint one picture. Landscape, 16:9. Compose it for that shape from the start. Do not stretch, squash, pad or resize it afterward.',
    'ATTACHED IMAGES\n'+attached.map((a,i)=>`Image ${i+1}: ${a.use}.`).join('\n'),
    `STYLE\nMatch image 1: ${style}.`,
    `PERIOD\n${period}.`,
    ...wrong.length?['MISTAKES TO AVOID\nAn earlier version of this picture had these mistakes. Do not repeat them:\n'+wrong.map(w=>'- '+w+'.').join('\n')]:[],
    `SCENE\n${s.place}`,
    ...s.people.length?['MAIN PEOPLE: exactly '+s.people.length+'\n'+s.people.map(({who,does,wear},i)=>{
      const x=cast[who];
      return `${i+1}. ${cap(x.name)}: ${x.look}. Wears ${wear??x.wear}. In this picture: ${does}.`;
    }).join('\n')]:[],
    `EVERYONE ELSE\n${s.others}`,
    ...objects.length?['WEAPONS AND OBJECTS\n'+objects.map(o=>'- '+o).join('\n')]:[],
    `COMPOSITION\n${s.view} Use the landscape and negative space to fill the width. Step back to fit the group. Allow legs and foreground to continue into the lower quarter under the caption. Keep faces and action clear above it. Leave a little empty space above the heads. No main figure or weapon tip is cut off by the edge. Keep the faces and the action inside the middle 70% of the width, because a phone shows only that part.`,
    ...(/horse|saddle|rider|mounted|gallop|steed|rides |Red Hare|Dilu/i.test([s.place,s.view,s.others,s.things,...s.people.map(p=>p.does)].join(' '))?
      ['SCALE\nEstablish a full-sized adult horse first, with a deep chest and long jointed legs. Seat the rider astride the saddle, one leg per side. In profile the far boot is normally hidden. A standing horse reaches a standing adult’s shoulder at the withers. From the saddle to the top of the head, the rider is about two thirds as tall as the horse is at the shoulder. The rider’s boots hang near the belly, leaving long legs visible beneath. Apply the same scale to foreground and distant riders.'] : []),
    `MUST BE RIGHT\n${body}.\n${s.check.map(c=>c+'.').join('\n')}\nNo writing, seals, signatures, borders or watermarks anywhere. No blood or wounds.`,
  ].join('\n\n');
  return {attached,text};
}

const shotIds=new Map(stories.flatMap(s=>s.shots).map(({shot,momentId,order})=>[momentId+'-'+order,momentId.split('-')[0]+'-'+shot.id] as const));
const captions=new Map(films.flatMap(f=>f.shots).map(s=>{
  const place=s.moment.id+'-'+s.step.order;
  return [shotIds.get(place)??place,s.step.text] as const;
}));
const titles=new Map(films.flatMap(f=>f.shots).map(s=>[s.moment.id,s.moment.title.en] as const));
const chapters=[
  ['yt','yellow-turbans','Yellow Turbans'],['dz','dong-zhuo','Dong Zhuo'],['cc','cao-cao-revenge','Cao Cao’s Revenge'],
  ['et','emperor-and-tigers','The Emperor and the Tigers'],['lb','fall-of-lu-bu','The Fall of Lu Bu'],
  ['guandu','guandu','Guandu'],['sd','sleeping-dragon','The Sleeping Dragon'],['rc','red-cliffs','Red Cliffs'],
] as const;

const paintingOf=(id:string)=>sectionPaintings[id]??scenePaintings[id];
const titleOf=(id:string)=>titles.get(id)??cap(paintingOf(id).alt.replace(/\.$/,''));
const accept=(id:string)=>'Accept it only if:\n\n'+scenes[id].check.map(c=>'- [ ] '+c).join('\n');
const list=(attached:{file:string}[])=>attached.map((a,i)=>`${i+1}. \`${a.file}\``).join('\n');

function picture(id:string){
  const own=id in sectionPaintings,painting=paintingOf(id);
  // A fix is described once, in fixes.md.
  if(painting.ready&&fixes[id])return `## ${titleOf(id)}\n\nPainted, but it needs a fix: see [Fix these pictures](fixes.md).`;
  const {attached,text}=prompt(scenes[id]);
  const over=(painting.scenes??(own?[]:[id])).map(s=>captions.get(s));
  return [`## ${titleOf(id)}`,
    painting.ready?`Painted: \`public${srcOf(id)}\`.`:`To paint. Save as \`public${srcOf(id)}\`, then set \`ready:true\` for \`${id}\` in \`src/data/paintings.ts\`.`,
    over.length?(own?'Shown on the section’s title card, and fills':'Fills')+' the screen under this caption: '+over.join(' / '):'Shown on the section’s title card, in the section bar and in the overview.',
    'Attach, in this order:\n\n'+list(attached),
    block(text),
    accept(id)].join('\n\n');
}

function fix(id:string){
  const {wrong,edit,alt}=fixes[id],{attached,text}=prompt(scenes[id],wrong),file='public'+srcOf(id);
  const head=[`Picture: \`${file}\``,'What is wrong:\n\n'+wrong.map(w=>'- '+w+'.').join('\n')];
  const framed=edit?undefined:(['keep','strip'] as const).find(k=>paintingOf(id)[k]);
  const cards=attached.slice(1).filter(a=>a.file.includes('/card-'));
  return [`### ${titleOf(id)}`,...head,...edit?[
    'Attach, in this order:\n\n'+list([{file},...cards]),
    block(`Edit image 1. Change only this: ${edit}.\nKeep everything else exactly as it is: every face, pose, piece of clothing, color, the background, the composition and the 16:9 shape.`),
  ]:['Attach, in this order. Do not attach the old picture, or its mistakes will be copied.\n\n'+list(attached),block(text)],
    accept(id)+'\n- [ ] None of the mistakes above is still there',
    `Save over \`${file}\`.${alt?` In \`src/data/paintings.ts\`, change the \`alt\` of \`${id}\` to: “${alt}”`:''}${framed?` In \`src/data/paintings.ts\`, delete the \`${framed}\` numbers of \`${id}\`, which belong to the old picture.`:''} Then delete \`${id}\` from \`docs/pictures/fixes.ts\`.`].join('\n\n');
}

function fixDocument(order:(id:string)=>number){
  const ids=Object.keys(fixes).sort((a,b)=>order(a)-order(b)||a.localeCompare(b));
  const small=ids.filter(id=>fixes[id].edit),strips=ids.filter(id=>fixes[id].wrong[0].includes('3:1')),bodies=ids.filter(id=>!small.includes(id)&&!strips.includes(id));
  const group=(title:string,intro:string,of:string[])=>of.length?`## ${title}\n\n${intro}\n\n`+of.map(fix).join('\n\n'):'';
  return note+[`# Fix these pictures: ${ids.length} left`,
    `This document is for ChatGPT to work through, one picture at a time. ${strips.length} pictures have the wrong shape, ${bodies.length} have wrong proportions and ${small.length} need one small change.`,
    `## Instructions for ChatGPT

1. Work through the list from top to bottom. Do **one** picture, show it, and wait for approval before you start the next.
2. Every entry is complete. Use only its own box and its own attached files. Take nothing over from the picture before it.
3. If you cannot open the listed files yourself, ask for them. Do not paint a person’s face from memory.
4. Paint landscape 16:9 from the start. Never stretch, squash, crop, pad or resize a picture, and never do it with a script.
5. Before you show a picture, compare it with its checklist. Look at the length of the legs, the size of each rider beside the horse, the hands, and both ends of every weapon. If something is wrong, paint it again first.
6. If a fix fails twice, start over from the box instead of editing the last try.
7. After approval, save the picture exactly as it was generated, follow the last line of the entry, and run \`npx tsx docs/pictures/build.ts\`. That takes the picture off this list. If you cannot write to the project, give the picture and that line to the user.`,
    `## Checklist\n\n${[...strips,...bodies,...small].map(id=>`- [ ] ${titleOf(id)} (\`${srcOf(id).slice(1)}\`)`).join('\n')}`,
    group('Wrong shape','These are old strips, three times as wide as they are high. Paint each one again.',strips),
    group('Wrong proportions','Paint each one again.',bodies),
    group('One small change','Edit the picture that is there.',small),
  ].filter(Boolean).join('\n\n')+'\n';
}

const portraitOrder=['zhao-yun','zhang-fei','zhuge-liang'] as const;
const portraitPose:Record<typeof portraitOrder[number],string>={
  'zhao-yun':'Alert and steady, looking past us to the left, mouth closed. A man who has decided to ride into an army and is not afraid. His white plume rises behind the helmet and stays inside the picture.',
  'zhang-fei':'Glaring straight at us, head pushed forward, brows down, nostrils wide, mouth closed and jaw set, as if about to roar. Loud even when silent.',
  'zhuge-liang':'Calm, chin level, eyes slightly to the side as if he has already seen the answer, the trace of a smile. His right hand holds the white feather fan low in front of his chest, so only its upper half shows and it does not cover his beard.',
};
const portrait=(id:typeof portraitOrder[number])=>{
  const x=cast[id];
  return [`## ${x.name}`,`Save as \`public/assets/portraits/${id}.png\`, then set \`ready:true\` for it in \`src/data/portraits.ts\`.`,
    `Attach, in this order:\n\n1. \`${refs}face-guan-yu.png\`\n2. \`${refs}face-liu-bei.png\``,
    block([
      'Paint one portrait of one man. Square, 1:1.',
      'ATTACHED IMAGES\nImages 1 and 2 are two other portraits from the same set. Match their painting style, line weight, warm light from the left, tan parchment background and size of the head in the frame. Do not copy their faces or clothes.',
      `STYLE\nS${style.slice(1)}.`,
      `WHO\n${x.name}: ${x.look}. Wears ${x.wear}.`,
      `EXPRESSION AND POSE\n${portraitPose[id]}`,
      'FRAMING\nHead and shoulders, turned slightly to one side, from just above the headgear to the upper chest. The face is centered left to right, its middle a little above the middle of the picture, and it fills about two fifths of the height. It has to read at the size of a small icon, so keep the shapes bold and the face uncovered.',
      `BACKGROUND\nPlain warm tan parchment. Nothing else.`,
      `MUST BE RIGHT\nOne person only, one picture only, not a grid. ${id==='zhuge-liang'?'One hand, with five fingers, and one fan of white feathers.':'No hands and no weapon in view.'} Both eyes match. No writing, seals, borders or signature. Late Han China, not Qing and not Japanese.`,
    ].join('\n\n')),
    'Accept it only if:\n\n'+{
      'zhao-yun':['He is clean-shaven, with thick straight brows and a wide, strong face','Silver helmet with a white plume, white cloak','He cannot be mistaken for Zhang Liao or Gao Lan on the existing sheet'],
      'zhang-fei':['The eyes are round and the beard is short and bristles outward','No long beard, so nobody takes him for Guan Yu','Black headwrap and dark iron armor'],
      'zhuge-liang':['He looks twenty-seven, with black hair','The fan is white feathers, not folding paper','The headcloth is soft silk, not a tall stiff hat like Xun Yu’s'],
    }[id].map(c=>'- [ ] '+c).join('\n')].join('\n\n');
};

const cardIds=(Object.keys(people) as PersonId[]).filter(id=>cast[id].card);
const uses=(id:PersonId)=>Object.values(scenes).filter(s=>s.people.some(p=>p.who===id)).length;
const card=(id:PersonId)=>{
  const x=cast[id],w=x.weapon;
  return [`## ${x.name} (${uses(id)} pictures)`,`Save as \`${cardOf(id)}\`.`,
    'Attach, in this order:\n\n'+[refs+'style-daylight.png',...x.face?[x.face]:[]].map((f,i)=>`${i+1}. \`${f}\``).join('\n'),
    block([
      'Paint one reference sheet of one person, for an artist who will paint them many times. Landscape, 3:2.',
      `ATTACHED IMAGES\nImage 1: the painting style only. Do not copy its people or objects.${x.face?`\nImage 2: ${x.name}’s approved face. Keep exactly this face, hair and beard.`:''}`,
      `STYLE\n${cap(style)}.`,
      `WHO\n${x.name}: ${x.look}. Wears ${x.wear}.`,
      `LAYOUT\nPlain tan parchment background. ${w?'Three parts side by side, with clear space between them':'Two parts side by side, with clear space between them'}:\n1. Left: a large head and shoulders, front view turned slightly, calm expression.\n2. ${w?'Middle':'Right'}: the same person standing, whole body from head to feet, front view turned slightly${w?', holding '+(w==='twinSwords'?'one sword in each hand, points down':w==='ironHalberds'?'one halberd in each hand, points up':w==='featherFan'?'the fan in front of the chest':'the weapon upright beside them, its foot on the ground'):', hands relaxed'}.${w?`\n3. Right: ${w==='twinSwords'||w==='ironHalberds'?'the same pair of weapons':'the same '+(w==='featherFan'?'fan':'weapon')} alone, drawn large and complete from end to end, straight and flat, so every part can be seen.`:''}`,
      ...w?[`WEAPON\n${cap(weapons[w])}.`]:[],
      `MUST BE RIGHT\nThe face is the same in both views. ${body.split('. Every horse')[0]}. ${w?'The weapon is the same in both places. Its pole or blade is one unbroken line, and nothing is cut off by the edge. ':''}No writing, labels, arrows or borders. ${period}.`,
    ].join('\n\n'))].join('\n\n');
};
const redHare=['## Red Hare ('+Object.values(scenes).filter(s=>s.horses?.includes('redHare')).length+' pictures)',`Save as \`${cardOf('red-hare')}\`.`,
  `Attach:\n\n1. \`${refs}style-daylight.png\``,block([
    'Paint one reference sheet of one horse, for an artist who will paint it many times. Landscape, 3:2.',
    'ATTACHED IMAGES\nImage 1: the painting style only. Do not copy its rider or background.',
    `STYLE\n${cap(style)}.`,`WHICH HORSE\n${horses.redHare}.`,
    'LAYOUT\nPlain tan parchment background. Left: the head and neck, large. Right: the whole horse from the side, standing, with a plain dark leather saddle, a bronze bridle and a dark-red saddlecloth.',
    'MUST BE RIGHT\nFour legs, correctly jointed. No rider. No armor, wings, flames or glowing eyes. No writing or borders.'].join('\n\n'))].join('\n\n');

export function files():Record<string,string>{
  const out:Record<string,string>={
    'docs/pictures/1-portraits.md':note+'# Step 1: three portraits\n\nZhao Yun, Zhang Fei and Zhuge Liang. Paint and approve these first. Their reference cards, and every picture they are in, copy these faces. [How to work](../illustrations.md)\n\n'+portraitOrder.map(portrait).join('\n\n')+'\n',
    'docs/pictures/2-reference-cards.md':note+'# Step 2: reference cards\n\nOne sheet per person: face, whole figure and weapon. They never appear in the app. Attaching the same approved card every time is what keeps a face and a weapon the same from picture to picture. Correct a card until it is right before using it, because every mistake on it will be copied. [How to work](../illustrations.md)\n\n'+[...cardIds].sort((a,b)=>uses(b)-uses(a)).map(card).join('\n\n')+'\n\n'+redHare+'\n',
  };
  const order=films.flatMap(f=>f.shots).map(s=>s.moment.id);
  const place=(id:string)=>id in sectionPaintings?order.indexOf(id):order.indexOf(id.split('-').slice(0,-1).join('-'))+.5;
  for(const [prefix,file,name] of chapters){
    const ids=Object.keys(scenes).filter(id=>id.startsWith(prefix+'-')).sort((a,b)=>place(a)-place(b)||a.localeCompare(b));
    const missing=ids.filter(id=>!paintingOf(id).ready);
    out[`docs/pictures/${file}.md`]=note+`# ${name}: ${ids.length} pictures, ${missing.length} still to paint\n\nEach prompt below is complete: attach the files in the order given and paste the whole box. [How to work](../illustrations.md)\n\n`
      +(missing.length?`Still to paint:\n\n${missing.map(id=>`- [ ] ${titleOf(id)}`).join('\n')}\n\n`:'')+ids.map(picture).join('\n\n')+'\n';
  }
  out['docs/pictures/fixes.md']=fixDocument(place);
  return out;
}

if(import.meta.url===pathToFileURL(process.argv[1]??'').href){
  for(const [path,text] of Object.entries(files()))writeFileSync(path,text);
  console.log(Object.keys(files()).join('\n'));
}

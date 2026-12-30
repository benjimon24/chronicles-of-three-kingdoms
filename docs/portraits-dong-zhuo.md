# Portraits for the Dong Zhuo chapter

Sixteen faces on one sheet, chosen for screen time and for the duels. They must look like the work of the artist who painted `public/assets/commanders.png`.

Zhang Fei has [a portrait of his own](pictures/1-portraits.md). If you have already made [reference cards](pictures/2-reference-cards.md) for people on this sheet, attach them too and keep those faces.

## How to make the sheet

1. Give the image generator `public/assets/commanders.png` as a style reference, along with the prompt below.
2. Ask for one square image, as large as it offers. 2048 pixels or more is best, because the duel panel shows a face large.
3. Check the result against the list below before using it.
4. Save it as `public/assets/commanders-dong-zhuo.png`.
5. In `src/data/portraits.ts`, replace the comment about this sheet with:

```ts
  {src:'/assets/commanders-dong-zhuo.png',columns:4,rows:4,names:[
    'Dong Zhuo','Lu Bu','Li Ru','Sun Jian',
    'Diaochan','Wang Yun','Hua Xiong','Chen Gong',
    'He Jin','Yuan Shu','Liu Xie','Liu Bian',
    'Li Jue','Gongsun Zan','Ding Yuan','Zhang Rang']},
```

Until then, each of these people keeps their name seal.

## Prompt

> Using the attached sheet as the exact style reference, paint a new sheet of sixteen different people from the Three Kingdoms period of China, around 190 CE. Match its semi-realistic ink-and-color painting, firm dark linework, warm side lighting and plain tan parchment background.
>
> One square image, divided into an exact 4 by 4 grid of equal square cells, with no gaps, borders, text, numbers or signatures. One person per cell, head and shoulders, three-quarter view, the face centered in the upper half of the cell at the same size as in the reference. No hat, plume or weapon crosses into another cell. Every face must be clearly different from the others and from those in the reference.
>
> Row 1, left to right:
> 1. Dong Zhuo: a huge, fat frontier warlord in his fifties. Heavy jowls, small cruel eyes, coarse beard, a smirk of contempt. Black and gold armor under a deep purple cloak with a fur collar.
> 2. Lu Bu: a tall, handsome, arrogant warrior of about thirty. Sharp brows, clean jaw, cold stare. Three-pronged purple-gold crown holding up his hair, with two long pheasant plumes curving back. Red brocade robe with a flower pattern over armor with beast-face shoulders.
> 3. Li Ru: Dong Zhuo's adviser, about forty. Lean, hollow cheeks, thin straggling beard, patient cold eyes. Black cap, gray and black robe.
> 4. Sun Jian: a bold commander in his mid-thirties. Broad forehead, wide face, short beard, fearless half-smile. Bright red headcloth, polished silver armor.
>
> Row 2:
> 5. Diaochan: a graceful woman in her twenties, calm and resolute, with sorrow in her eyes. Hair pinned high with a simple gold ornament. Modest, high-collared, layered court robes in pale rose and ivory.
> 6. Wang Yun: a thin, dignified minister in his fifties. Gray beard, worried brow, determined eyes. Black official's hat, dark crimson court robe.
> 7. Hua Xiong: a towering warrior in his thirties. Lean and fierce like a leopard, wild short beard, scar on one cheek. Dark iron helmet, purple scarf.
> 8. Chen Gong: an upright magistrate in his thirties. Narrow face, neat mustache and small beard, a look of doubt. Black official's cap, plain gray-blue robe.
>
> Row 3:
> 9. He Jin: a general in his fifties, raised from butcher to supreme command. Fleshy, ruddy, richly dressed, unsure of himself. Gilded helmet, scarlet cloak.
> 10. Yuan Shu: a vain nobleman in his thirties. Narrow eyes, thin mustache, chin raised, sneering. Ornate gold crown, rich yellow silk robe.
> 11. Liu Xie: a boy of nine, composed beyond his years, meeting the viewer's eye. Small gold hairpiece, simple ivory imperial robe.
> 12. Liu Bian: a boy of about fourteen, frightened and close to tears. Imperial crown with hanging beads, black and red imperial robe.
>
> Row 4:
> 13. Li Jue: a brutal frontier general in his forties. Weathered face, broken nose, ragged beard. Fur-trimmed dark armor, purple sash.
> 14. Gongsun Zan: a cavalry commander in his thirties. Handsome, proud, windburned, short beard. Silver helmet with a white plume, white cloak.
> 15. Ding Yuan: a stern provincial governor in his fifties. Square face, iron-gray beard. Bronze helmet, brown cloak.
> 16. Zhang Rang: an old palace eunuch. Smooth, beardless face, thin lips, watchful sidelong look. Tall black court cap, dark teal silk robe.

## What the novel gives

These details come from the text of 三國演義. The other faces, ages and colors are our own design.

| Person | Detail | Chapter |
|---|---|---|
| Lu Bu | 三叉束髮紫金冠, 西川紅錦百花袍, 獸面吞頭連環鎧, and pheasant plumes (雉尾) in the verse | 5 |
| Sun Jian | 廣額闊面 | 2 |
| Sun Jian | 爛銀鎧 and 赤幘. He later escapes because Zu Mao takes the red headcloth, so it must be easy to see | 5 |
| Hua Xiong | 虎體狼腰，豹頭猿臂 | 5 |
| Dong Zhuo | 肥胖, too fat to catch Lu Bu | 8 |

The novel makes Diaochan sixteen by Chinese count. The portrait shows an adult.

## Check before using it

- The grid is even: every face sits fully inside its own quarter-width cell.
- The people are in the order above.
- Lu Bu, Hua Xiong and Li Jue can be told apart at 42 pixels.
- Beside the existing sheet, the background, linework and face size match.
- There is no lettering, and no extra fingers or broken armor straps.

Then play the duels at Hulao Pass and Sishui Pass, and look at the caption, the kill panel and the search list.

---
name: writing-dramatic-moments
description: Use when writing or rewriting scenario story content - moments, shots, labels, English or Chinese captions, quotes, or when text feels flat, passive, or like a list of events. Turns a researched dossier into character-driven drama.
---

# Writing Dramatic Moments

A viewer remembers people making hard choices. They forget lists of battles. Every shot is a person doing something to get what they want, while someone or something stands in the way.

**Needs:** a dossier with `events`, `conflicts` and `quotes` (from `researching-a-campaign`). If those are missing, research first. Drama built on unchecked events has to be thrown away.

**Writes:** `moments`, including `cast`, `turn` and `shots`. Format: [dossier-format.md](../researching-a-campaign/dossier-format.md).

## Story basis

The Romance leads. It decides which scenes, dialogue and duels appear. Dates, places and army movements follow the records, unless the scene itself exists only in the novel. The caption tells the story cleanly. The shot's `note` tells the viewer what comes from where.

## Workflow

1. **Find the turn.** Name the one decision the moment hangs on: who decides, what they choose, what it costs. Point `turn.costShotId` at the later shot where the cost lands, in this moment or a later one. If it lands outside this dossier, describe it in `turn.costLater`. A moment without a decision is background: fold it into a neighbor.
2. **Fill in the cast.** For each main figure: `wants`, `fears`, `knows`, `doesNotKnow`. People act only on what they know at that point. The gap between what the viewer knows and what the character knows is your best source of tension.
3. **Choose the quote.** Look for a famous line in every moment (see below).
4. **Break it into shots.** Usually five: want, obstacle, choice, clash, cost. End the shot before a big event on a question or a threat, so the viewer needs the next one.
5. **Write the English, then the Chinese.** Write each Chinese caption as Chinese prose for that shot, not as a translation of the English.
6. **Read all the captions aloud in order**, without the map. Someone new to the period should be able to follow who wants what and who did what to whom.
7. **Run the checker** and fix what it reports:
   `node .claude/skills/reviewing-a-scenario/check-dossier.mjs docs/scenarios/<chapter-id>/dossier.json`

## Heroic moments

These are the scenes people come for: one person does what no one else could. Look for them in every campaign, and when you find one, slow down. Give it three shots or more, and take the time from marches and councils.

1. **The odds.** Show what the hero faces, through someone else's fear or doubt. The hero answers with a line that shows character.
2. **The deed.** One person against many, told in physical detail: what they ride, what they carry, how the enemy gives way.
3. **The proof.** They come back with it done, and others react. No one dares follow, a rival goes pale, a lord stares.

Guan Yu at Baima, from the novel and his biography:

> Cao Cao races to Baima and points out Yan Liang. "He looks like a man with his head for sale," says Guan Yu.
> Guan Yu charges alone into Yan Liang's army. Ten thousand men split before him like a breaking wave.
> Guan Yu strikes down Yan Liang, takes his head and rides out. No one dares stop him. The siege is broken.

One caption had held all of this: "Guan Yu spots Yan Liang's canopy, charges through his men, stabs him and cuts off his head." It was accurate, and it was over before anyone could feel it.

Name the hero, not "Guan Yu and Zhang Liao's force". On the map, give them their own marker and route so they visibly leave their army behind. Take the details from the sources. The records are often as bold as the novel: 刺良於萬眾之中 is from his biography. Heroism isn't only killing: holding a bridge, refusing a bribe or telling a lord the truth can get the same treatment.

## Set-piece duels

A famous duel often looks as if no one decides anything. The decision belongs to whoever steps forward when they could have stayed back, so tell it from their side. At Hulao Pass, the great lords' champions have failed, and Zhang Fei, who serves a man of no rank, rides at Lu Bu anyway. The risk he takes can serve as the cost, for instance when he can't win alone and his brothers must ride into danger too. Treat this as one example, and look for the choice in your own scene. A duel doesn't have to follow the five-step pattern, and it can put more than two people on screen when that is the point. End on its high point, not on the skirmish after it.

Keep the turn inside the scene. Bringing in a later event, such as the burning of a capital, just to supply a cost crowds the ending and claims a cause the sources may not give.

## Active language

Name who acts, what they do, and whom they do it to. This covers **labels, captions, titles and Chinese text**.

| Hides the actor | Shows the actor |
|---|---|
| Wen Chou falls | Guan Yu kills Wen Chou |
| Yijing falls | Yuan Shao storms Yijing |
| Wuchao burns | Cao Cao burns the grain at Wuchao |
| The surrender | Zhang He goes over to Cao Cao |
| 文醜戰死 | 關羽斬文醜 |

Use a strong physical verb: *storms, slips across, cuts down, seals up, begs*. Give the subject to the person whose choice it is, not to an army, a place or "the situation".

## Clear to a newcomer

The viewer has never heard of these people and hears each caption once. Every row below confused a real viewer.

| Leaves the viewer guessing | Tells them |
|---|---|
| Dong Zhuo says he came to guard. “Why are you still on your horse?” | Dong Zhuo says he came to guard the emperor. Liu Xie snaps: “Why are you still on your horse?” |
| Li Su brings Lu Bu gold and a horse. | On Dong Zhuo’s orders, Li Su brings Lu Bu gold and a horse. |
| Yuan Shao hangs his staff of office on the gate and rides north. | Yuan Shao quits Dong Zhuo’s court. He hangs his staff of office on the gate and flees north. |
| the eunuchs who run the palace | the eunuchs led by Zhang Rang who run the palace |

- **Give every quote its speaker in the same sentence**: "Liu Xie snaps: “…”" or "“…” says Guan Yu". It matters most when two people are talking.
- **Say whom an agent serves and who sent them.** For envoys, spies and officers, name the master whose plan it is. If the plan matters, give the master a shot making it before the agent acts. Say so again when they change sides.
- **Give the meaning of a custom before the gesture.** Hanging up a staff, sending back a seal or cutting a robe means nothing to a newcomer. Explain the custom itself in the note.
- **Name the leader of a group** the first time it appears.
- **Describe fighting in plain words.** Military shorthand such as "shatters his line" or "turns his flank" loses a newcomer. Say what they would see: "Lu Bu charges straight through his army, and the soldiers scatter."
- **Say why someone kills, betrays or draws a sword**, in that caption or the one before. "Chen Gong draws his sword over the sleeping Cao Cao" is a puzzle until we hear that he took him for a good man and now fears what this killer will do next. The novel usually gives the thought. Strong feeling needs its cause too: "Many weep" means nothing until we hear the vow that moved them.
- **Say who a minor figure is on arrival, and again when they return.** "His adviser Li Ru", "Dong Zhuo’s general Hua Xiong". After about ten shots away, a name alone is forgotten: "Liu Bian, the boy emperor he deposed". The card beside the caption is not enough, because viewers listen.

## Crediting a kill

A death lands harder when a named rival deals it. Credit one general with another general's death wherever possible:

1. The novel names the killer: use that name, even if the records differ.
2. Only the records name the killer: use that name.
3. Neither does: credit a general who was in that fight. Prefer the one with the strongest link to the victim, such as a rival or someone with a debt to repay.

This rule is for generals the viewer knows by name. A minor champion who appears only to lose can stay unnamed ("spears a champion") and needs no `kills` entry.

Record it in the shot's `kills` with `basis` set to `novel`, `records` or `dramatized`, and explain it in `note`. For `dramatized`, the note says the credit is ours. The credited general must be alive, on the right side, and shown on the map in that shot. Who died, when and where still follow the records unless the scene comes from the novel.

**The kill panel** (portraits, slice and X) stops the film, so save it for a thrilling kill between two famous generals, such as Guan Yu and Yan Liang. Two or three in a chapter keep it special. Murders, poisonings, executions, ambushes and deaths of lesser officers are told by the caption and the map, though they still need a `kills` entry. Choose them in the chapter's film file.

## Character

- **Show feeling through action.** "Cao Cao runs out barefoot to greet Xu You" beats "Cao Cao is delighted."
- **Introduce people by their stake.** "Zhang Liao fears this could get Guan Yu killed" tells us more than "Zhang Liao, a general under Cao Cao". Add the role only when the viewer needs it to follow.
- **Introduce main characters before they matter.** Give each one a shot of their own (`introduces`) just before their first big scene. Build it on one telling fact or deed, not a job title, and pick one that bears on the scene it leads into. Before Sun Jian marches on Dong Zhuo, tell how he once urged his commander to execute him. That he scared off pirates at seventeen is a better-known story, but there it has nothing to do with the war and a viewer called it out of place. The opening shot also says who holds power and what they are fighting over.
- **Let opponents be right.** Give the losing side its best argument. Ju Shou's good advice makes Yuan Shao's refusal hurt.
- **Explain changes of heart.** When an old enemy helps, or a friend turns, say why in that shot. Guan Yu fighting for Lu Bu makes no sense until we hear that Liu Bei has put the quarrel aside.
- **Carry debts forward.** A favor, insult or warning in one moment should be paid off in a later one.
- **Keep to one or two people per shot.** Use full names, since many names look alike to newcomers. Leave out the names of minor champions who appear only to lose.
- **Turn a run of duels into a story.** A list of fights won is not drama. Pick the fight where someone risks something they care about, and use the others to show what they are up against.

## Famous quotes

Fans wait for these lines. Put one in every moment that has one, and build the shot so it lands: the shot before sets up the pressure, the quote shot contains little else.

- Take the line from the dossier's `quotes`, where its Chinese has been checked against the text. If you remember a line that isn't there, look it up and add it before using it.
- The Chinese caption uses the original wording. Trim it if needed, and keep the words that make it famous, in their original order.
- The English is our own translation: short, speakable, and true to the meaning.
- Say who speaks and to whom. Popular sayings and the novel's own verse count as famous lines too, such as 人中呂布，馬中赤兔. Give them the speaker `saying` or `narrator`, and put them in both languages.
- When the novel and the records word a line differently, use the novel's and give the other in the note.
- If a moment truly has no quotable line, set `noQuoteReason`.

## Quotation marks

Without marks, dialogue reads like narration, and viewers can't tell who is talking. Put marks around **every** direct word a person speaks, shouts, thinks, writes or orders, in both languages: “…” in English, 「…」 in Chinese. This covers our own paraphrased dialogue as well as famous lines.

| Unmarked | Marked |
|---|---|
| I made you my guest, and this is my thanks? shouts Cao Cao. | “I made you my guest, and this is my thanks?” shouts Cao Cao. |
| 曹操罵道：我待你為上賓，你為何忘恩負義？ | 曹操罵道：「我待你為上賓，你為何忘恩負義？」 |
| “I have no luck, and you all pay for it,” says Liu Bei. Go and find a better lord. | “I have no luck, and you all pay for it,” says Liu Bei. “Go and find a better lord.” |

- Reported speech stays plain: "Ju Shou tells him to wait", 沮授勸他緩進.
- Give every marked line a clear speaker, even a crowd: “Do not let Liu Bei escape!” shout Cao Cao's men. Two people never share one pair of marks.
- Set `quoteId` only for a line in `quotes`, which must match its source word for word. Our own dialogue has marks and no `quoteId`. The same person can say both in one pair of marks, so avoid a second tag such as "he adds" or 又說.

## Pictures

Every section gets one picture for its title card. A picture that covers the map during a scene is only for an iconic moment: one that fans of the novel know by name, such as the peach garden oath or Dong Zhuo hurling the halberd at Lu Bu. A still map is not a reason to add one. Most councils, banquets and letters stay on the map.

- Add each section to `sectionPaintings` in `src/data/paintings.ts` with `ready:false`, and describe its picture in `docs/pictures/titleScenes.ts`. Show the section's best-known or most telling moment. The title card stays plain until someone paints it.
- One picture per moment. If the section's own picture shows it, list the scene in that picture's `scenes`.
- Otherwise add an entry with `ready:false` to `scenePaintings` in `src/data/paintings.ts`, and describe it in `docs/pictures/scenes.ts` (see below). The app shows the map until someone paints it.
- Describe the picture for a painter who knows nothing: where each person is, what each hand does, which weapon is whose, who is not there. Check looks, animals and objects against the novel. New people go in `docs/pictures/cast.ts`, and must match their portrait. Never state pixel sizes: ask for landscape 16:9. Keep the people inside the middle 70% of the width, because a phone cuts off the sides. Then run `npx tsx docs/pictures/build.ts`.
- Keep the map for any scene where someone marches, fights or takes land, and for the cards that introduce people.

## Fit

Captions are read aloud. Aim for 10 to 22 English words in 6 to 9 seconds. Short sentences and plain words. One idea per shot. Aim for 20 to 40 Chinese characters. The app allows at most 15 English characters, counting spaces, for each second. If a quote needs setup, put the setup in the shot before.

## Example

The records say Cao Cao's men killed Wen Chou and name no one. The novel gives the kill to Guan Yu.

**Flat:** "South of Yanjin, a battle is fought over the baggage. Wen Chou falls."

**Dramatic:**
> *Label:* Guan Yu kills Wen Chou
> *Caption:* Wen Chou's riders scatter to loot the carts. Guan Yu runs Wen Chou down and cuts him from his horse.
> *中文:* 文醜部下爭搶輜重，陣腳大亂。關羽縱馬趕上文醜，腦後一刀，將他斬於馬下。
> *Kill:* guan-yu, wen-chou, `novel`
> *Cost, in the next shot:* Yuan Shao blames Liu Bei and orders him beheaded.
> *Note:* The novel credits Guan Yu. The records say Cao Cao's cavalry killed Wen Chou and don't name the man.

The full version is in [example-dossier.json](../researching-a-campaign/example-dossier.json).

## Before handing over

- Does every label name a person or force doing something?
- Does every quote name its speaker, every agent their master, and every custom its meaning?
- Does every heroic deed get its own shots: the odds, the deed and the proof?
- Does each moment turn on a choice, and does its cost appear on screen?
- Is every direct word in quotation marks, in both languages, with a clear speaker?
- Does every famous line have a `quoteId`, with its source checked?
- Does every scene from the novel, and every dramatized kill, have a note?

Next: `plotting-army-movements`.

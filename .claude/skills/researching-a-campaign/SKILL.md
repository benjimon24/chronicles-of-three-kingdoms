---
name: researching-a-campaign
description: Use when starting a new chapter, campaign or battle, or when a scenario needs dates, sources, famous quotes, or an answer to what the novel and the historical records each say. Builds the chapter dossier the other scenario skills rely on.
---

# Researching a Campaign

Build one dossier per chapter at `docs/scenarios/<chapter-id>/dossier.json`. The story and the map both draw on it, so a wrong date or passage here becomes a wrong caption and a wrong army later.

**Writes:** `sources`, `people`, `events`, `conflicts`, `quotes`. Format: [dossier-format.md](dossier-format.md). Reuse the chapter, character and location IDs in `src/data/chapters.ts`, `characters.ts` and `locations.ts`.

## Workflow

1. **Set the limits.** Name the opening and closing events. Check what the neighboring chapters already cover, and who is alive and on which side at each end.
2. **Read the novel's chapters.** List its scenes, duels, heroic deeds and famous lines. For each heroic deed, copy the physical details and how others react. These are the candidates for the story.
3. **Read the records.** Start with the annals of the main actor for the sequence. Then read the biography of every commander involved, because details often appear only there.
4. **Build the event list in time order.** Each event gets a date, place, people present and a passage.
5. **Record every conflict** between the novel and the records, or between two records. State which one the story uses.
6. **Collect quotes.** Aim for two or three candidates for each likely moment.
7. **Open every passage**, read enough around it to be sure who is acting and when, and copy the Chinese words that support the claim. Only then set `checked: true`.
8. **Run the checker:** `node .claude/skills/reviewing-a-scenario/check-dossier.mjs <dossier> --texts <folder>`

## Which source decides what

| Question | Follow |
|---|---|
| Which scenes, duels and dialogue to show | The novel (三國演義) |
| Dates, order, places, army movements, control of territory | The records |
| Who killed whom | The novel first, then the records |

Among the records, start with 三國志. Then use 後漢書 for the years before 220, and 資治通鑑 to put events in order. 資治通鑑 was compiled about 800 years later, so treat it as a careful secondary account. Pei Songzhi's commentary on 三國志 quotes many lost works of uneven quality: name the work quoted, such as 曹瞞傳, not just "the commentary".

Search that commentary before writing "only in the novel" in a note. Many famous scenes also stand in one of the works it quotes, such as Taishi Ci's promise to be back by noon, which is in 吳歷. Search in simplified characters too, because some saved texts mix the two.

A record's silence matters too. "The records don't name the killer" and "the records give no route" are findings: write them down, because the story and the map treat those gaps differently.

## Finding text

- Chinese Wikisource has 三國志 with commentary, and the novel. For plain text, request `https://zh.wikisource.org/w/index.php?title=<page>&action=raw`. The records are under titles like `三國志 (維基文庫點校本)/卷01`, and the novel under `三國演義/第026回`. If you get a short `#REDIRECT` line, fetch the title it names.
- Save each text as `<source id>.txt` in a scratch folder outside the repo. The checker can then confirm that every passage really appears in it.
- ctext.org forbids automated downloads. Leave it for people to open by hand.
- Rafe de Crespigny's books are the best English scholarship on this period. Cite title and page, and don't copy long passages. Check the rights before linking a copy.
- Write our own English translations.

Memory is good for finding a passage and unreliable for quoting one. Characters, chapter numbers and speakers drift. Leave `checked: false` on anything you haven't opened.

## Dates

Record the date as the source gives it (for example 建安五年二月) and a Western year. The Chinese year starts in late January or February, so events in the eleventh or twelfth month may fall in the next Western year. Give an exact Western day only when a conversion table supports it, and name the table. Otherwise use a month, season or year.

`order` puts events in sequence. Where the sources don't settle the order, set `certainty` to `disputed` and explain it in a conflict. Give a scene that exists only in the novel the place the novel gives it, between the real events on either side.

## Quotes

For each: the exact Chinese, our translation, speaker, listener, occasion and passage. Mark `famous: true` for lines a fan would recognize. The same line may differ between works. Cao Cao's remark after killing the Lü household is 寧教我負天下人，休教天下人負我 in the novel, and shorter and narrower in the commentary. Record both.

## Before handing over

- Does every event have a passage someone can open and find?
- Are the novel's scenes listed as events with `basis: "novel"`, so the story can cite them?
- Is every commander's whereabouts known, or marked unknown, for the whole campaign?
- Did you tell the user which conflicts most affect the story?

Next: `writing-dramatic-moments`.

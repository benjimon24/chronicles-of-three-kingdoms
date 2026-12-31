---
name: reviewing-a-scenario
description: Use when a scenario, moment or shot is drafted or changed and needs checking before it goes into the app - compares captions, map, sources and quotes shot by shot, and judges whether the drama works.
---

# Reviewing a Scenario

Most defects are disagreements: the caption says one thing, and the map or source says another. Each part looks fine alone, so review them side by side, one shot at a time.

**Needs:** a dossier with shots and map states. **Writes:** `findings`.

## Workflow

1. **Run the checker in final mode** and fix every error:
   `node .claude/skills/reviewing-a-scenario/check-dossier.mjs <dossier> --final --texts <folder>`
   The folder holds the saved source texts, one `<source id>.txt` each, and lets it confirm that every Chinese passage is real. If the texts are gone, download them again (see `researching-a-campaign`).
   Then run `check-movement.mjs <dossier> --terrain --journeys` from the same folder. It must report nothing to check.
   Look at each warning, then fix it or record why it stands.
2. **Get fresh eyes.** Whoever wrote a scene sees what they meant to write. Give the review to a new agent with this skill and the dossier path, and none of your reasoning. If you can't, say in your report that the author did the review.
3. **Review the drama**, reading only the captions in order.
4. **Review each shot** against its map and its sources.
5. **Follow each person.** Give a second fresh agent only the printed journeys, the captions and the source texts, and ask it to confirm every place and direction. Reviewing shot by shot misses these errors, because each shot looks fine alone.
6. **Record findings** by shot ID with the problem and a suggested fix. Fix them, then review the changed shots again.

## Drama, captions only

- After each moment, say in one sentence who wanted what, what they chose and what it cost. If you can't, the moment fails.
- Does each label and caption say who did what to whom? Check deaths, surrenders and captures of cities first.
- Does every heroic deed get room: the odds, the deed, and how others react?
- Is a named general credited with each general's death?
- Does each quote land, with pressure before it and room around it? Is a famous line missing?
- Does the Chinese read as Chinese, and does it say the same thing as the English?
- Could a newcomer tell the people apart?
- Is every direct word in quotation marks, in English and Chinese? The checker can miss a line that names no speaker.
- For every quote, who is speaking? For every agent or officer, whom do they serve, and whose order is this?
- Does any gesture, title or custom need explaining to someone new to the period?

## Each shot, side by side

- **Caption and map:** same people, same place, same moment, at the start and at the end.
- **Movement:** watch the shots in order on the running map. Can you tell where each army came from? Does its line follow a road or valley? Does the camera move only when the story does, and is anything hidden behind the map key or a panel?
- **Pictures:** does each one show an iconic moment fans know by name, with no second picture of the same moment, and does its prompt match the caption?
- **Card and story:** the line under each portrait is true at this moment. After someone changes sides, dies or loses a city, look at every later card.
- **Caption and source:** open the link. The passage must support this claim, not just the same battle.
- **Quote and source:** compare it character by character. Check the speaker.
- **Order:** nothing happens before its cause. No one acts on news they haven't received.
- **Notes:** a viewer can tell what comes from the novel, what the records say, and which kill credits are ours.

## When the user corrects something

Treat a correction as one example of a kind. Look for the same problem in every other shot and fix those too. Then add the rule to the skill it belongs to, and to `check-dossier.mjs` if a script can detect it, so the next chapter starts with it.

## Reporting

Give the user the counts, the open problems and anything you could not check, such as a passage that wouldn't load. A shot passes only when its passages were opened. "No errors from the checker" means the links and order are consistent. It says nothing about whether the history is right or the scene is any good.

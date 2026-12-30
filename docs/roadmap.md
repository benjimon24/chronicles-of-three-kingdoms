# Remaining stages

**Next up is Stage F, a complete Guandu review.** The current build covers 24 moments, 131 shots and about 28 minutes of playback. Watch once without interruption, then inspect each moment in the atlas.

**The Sleeping Dragon is chapter 7** (201 to 208, 23 sections, 110 shots, about 31 minutes). Its story is in [dossier.json](scenarios/ch07-sleeping-dragon/dossier.json). It tells Changban, so the Red Cliffs chapter, now chapter 8, opens after it. Its five pictures are waiting to be painted ([illustrations.md](illustrations.md)), and Zhao Yun, Zhang Fei and Zhuge Liang still need portraits.

**Red Cliffs is chapter 8** (winter 208, 18 sections, 141 shots, about 35 minutes). Its story is in [dossier.json](scenarios/ch08-red-cliffs/dossier.json). The siege of Jiangling, once its last section, now opens chapter 9. Its six pictures are waiting to be painted, and Zhou Yu, Sun Quan, Lu Su and Huang Gai still need portraits.

Stages A through E covered story, map reconstruction, illustrations, cinematic playback and audio. The stages below are proposed work packages based on milestones M4 through M7 in [section 8 of the design plan](design-plan-v1.md). The stage letters are local shorthand. No release date or chapter order has been agreed.

## F — Review the Guandu story and map (M5)

In progress. The [review log](guandu-review.md) records the first pass over all 60 shots and the open issues.

- [ ] Record issues by moment, shot and timestamp. Compare the caption, illustration, narration, army positions and territories at the start and end of each shot.
- [ ] Trace Yuan Shao’s main force from Liyang across the Yellow River. Distinguish the advance force at Baima from the later crossing. Check that the final retreat reverses the journey clearly.
- [ ] Follow Liu Bei and Guan Yu separately. Show who each serves, what each knows and why Guan Yu leaves Cao Cao. Separate documented events from Romance episodes.
- [ ] Verify the Wuchao raid, the defense of Cao Cao’s camp and the defections against the cited accounts. Check editions, translations and usage rights. Keep reconstruction notes accessible in the sources panel.
- [ ] Listen for inconsistent name pronunciations, clipped words and effects obscuring speech. Review the opening pause in the retreat.

**Done when** every shot has a recorded review result and the chapter has no unresolved contradictions or broken citations.

## G — Connect people, places and factions (M4 and M5)

- [ ] Open Cao Cao and Yuan Shao from the map at several dates. Reconcile their rosters with the commanders visible on the map, including stacked armies and defectors.
- [ ] Follow a commander from the map to a dossier, relationship view and location history. Return to the same shot with the same map view and spoiler settings.
- [ ] Check both languages, contextual History and Romance comparisons, search, bookmarks and the full biography option. Record any missing features separately from defects.

**Done when** both faction perspectives can be explored without losing the timeline position or revealing later events unintentionally.

## H — Test and prepare the public preview (M6)

- [ ] Run all 12 moments at each playback speed. Pause, seek, replay, switch audio channels and exit mid-scene. Check synchronization after each action.
- [ ] Inspect zoom transitions for label jitter, missing commander names, ambiguous clashes and obscured tooltips. Test keyboard navigation, reduced motion and narrow screens.
- [ ] Agree on browser and performance targets. Measure initial loading, map responsiveness and audio downloads. Test slow connections and failed asset requests.
- [ ] Run type checks, automated tests and a production build from a clean checkout. Verify asset rights, deployment, backups and rollback. Label unfinished chapters clearly.

**Done when** the agreed checks pass, editorial review is signed off and no release blockers remain.

## I — Expand the timeline (M7)

- [ ] Choose the next chapter and define its opening and closing world states. Keep the coalition against Dong Zhuo in its own chapter.
- [ ] Reuse stable character, faction and location IDs. Check that allegiances, borders and surviving commanders carry across chapter boundaries.
- [ ] Build one representative moment end to end before producing a full chapter. Repeat the story, map, illustration, playback, audio and review process.

**Done for each chapter when** its transitions fit the neighboring chapters and it passes the same review as Guandu.

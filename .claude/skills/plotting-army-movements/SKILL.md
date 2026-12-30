---
name: plotting-army-movements
description: Use when placing or moving armies, commanders, routes, clashes or territory on the scenario map, or when a unit jumps, arrives too early, is routed before contact, or disagrees with the caption.
---

# Plotting Army Movements

The map is evidence. Viewers trust an arrow more than a sentence, so show only what the sources support, and mark what we worked out ourselves.

**Needs:** `events` and `shots` in the dossier. **Writes:** each shot's `map`. Format: [dossier-format.md](../researching-a-campaign/dossier-format.md).

## Workflow

1. **Make a position table first.** One row per commander, one column per event: where they are, whose side they are on, and the passage that says so. Fill gaps with "unknown", not a guess. This catches most errors before anything is drawn.
2. **Place each shot's forces.** Give every force a start and an end. The start matches where the last shot left it.
3. **Draw routes** for forces that move.
4. **Set statuses and clashes** in the order they happen on screen.
5. **Change territory** only in the shot whose event changes it.
6. **Compare the map with the caption.** Everyone the caption shows acting in the field is on the map, in that place.
7. **Run both checkers:**
   `node .claude/skills/reviewing-a-scenario/check-dossier.mjs <dossier>`
   `node .claude/skills/reviewing-a-scenario/check-movement.mjs <dossier> --terrain --journeys`
   The second follows each person, whichever flag they are under. It finds people who jump, vanish or stand in two places, cities drawn in the wrong spot, roads over mountains, retreats toward the enemy, and arrows that disagree with the caption's compass direction.
8. **Read the journeys** it prints, one person at a time, beside the sources. For each line ask: which passage puts them here, and how would a viewer know how they came?

## Rules

**Positions**
- For a Han city or county, use its seat in the CHGIS gazetteer (`https://chgis.hudci.org/tgaz/`). Compare it with the marker in `src/data/locations.ts`. If they are more than a few kilometers apart, the app may be using the modern city: use the historical spot and tell the user, so the marker can be fixed too.
- For anything else, use the app's marker or a stated reconstruction.
- The sources rarely place camps and fords exactly. Mark those `reconstructed`.
- Separate the advance force from the main army, and a commander from a detachment sent under someone else.

- Show only the forces in view or needed to understand the shot. A camp outside the view doesn't have to be repeated.
- A general in the field stays on the map in later shots, whenever their place is in view, until they are beaten, die or leave. A general who marches out in one shot and is gone in the next confuses the viewer.
- On a wide map, people in one place share one force (`liu-hong zhang-jun`). Separate flags get pushed apart, and on a wide map that can put someone at court hundreds of kilometers away.
- If a force moves between shots with no route shown, say why in its `movedOffscreen`. That is for journeys the story skips. Someone the last shot showed marching along belongs in the marching force instead.
- When someone does leave the map while the view stays, list them in the shot's `map.leaves`.
- Add each new city to `reviewing-a-scenario/han-places.json`, so the checker can catch it drawn in the wrong place.
- When a section begins somewhere new, the film opens on the wider region and zooms in before anyone moves. The app does this by itself (`openWide` in `src/engine/film.ts`), so don't add an extra wide shot for it.

**Routes**
- The basis is `documented` when a source gives the path or its stops, and `reconstructed` when it gives only the two ends.
- If the source gives no journey, move the person between shots without an arrow, and say so in the note.
- Show where a main force comes from. Its first shot has its camp and its destination in one view, both named, and the march runs unbroken from there. An army that appears near its goal looks as if it came from nowhere.
- Trace roads on elevation data, with a waypoint at each bend. A line with two points is drawn as an arc, straight over the mountains.
- Name the stops the atlas has no marker for, in `map.places`.
- Name a route's start after the place it leaves, not the place it reaches.
- If a road truly crosses mountains, put the reason in the route's `overMountains`.
- Follow river valleys, passes and known fords. The lower Yellow River ran a different course then, so use the app's Han-era river, not the modern one.

**Camera**
- The camera fits everything in the shot, and neighboring shots in one area share a view. Every change of view should mean the story has gone somewhere.
- Add points to `map.frame` to hold one view through a campaign, or to show how two places relate. Keep the upper left clear for the map key, and the right side clear in introductions.
- When several flags stand within a few kilometers, the app pushes them apart, and the push grows with the width of the frame. Keep the frame tight, give people a little space north to south, and look at the result on screen: nobody may end up across the river or on the enemy's side.
- Avoid wide, close, wide in three shots running unless the story really jumps.

**Status**
- Check which way the loser runs. Sources often give it indirectly, by saying where he turns up next.
- A force becomes `routed` or `retreating` at the end of the shot in which it is beaten, never at the start.
- A retreat heads away from the enemy. If someone rides out, loses and runs in one shot, start them where they fight and draw only the flight, or the map labels their charge "Retreat".
- Put `kills` in the shot where the killer reaches the victim. The blow lands when the riding stops. The ride home, or the head thrown down in camp, is the next shot, without the victim.
- A dead or captured commander leaves the map after that shot. Their troops continue under someone else or scatter.
- When someone changes sides, their faction changes in the shot that shows it.

**Territory**
- Control changes with a cited event, not with an army passing through. Use `contested` until the sources settle it.
- Give each side in a war its own colored land, and an alliance its leader's color. Its documented camps and home cities lie inside that land.
- Neighbors share one border, using the same points. Place it just outside the last pass or city the defender holds.
- When a side loses a city, redraw its land in the same shot, back to the front line the records give. When an alliance breaks up, its shared land goes too.
- Test it: name one city or camp per side, and check who holds it before and after each change.
- When a revolt or a following spreads, show it growing across the map, region by region, in the order the sources give. Draw land where people only sympathize as a pale wash (`influence`), and land they have taken in full color. Take each region back in the scene where its army is beaten.

**Fire and smoke**
- Put them on the place the caption says is burning. They default to where the scene's lead ends up, so set the site when the lead is elsewhere. Name on the map wherever the lead is headed, so nobody seems to run into the flames.

**Duels and heroic deeds**
- Give the hero a marker and route of their own, starting from their army, so the viewer sees them ride out alone. Leave their army holding behind them.
- The real distances are tiny. Spread the positions just enough to read on the map, and mark them `reconstructed` or `literary`.

**Scenes from the novel**
- Draw the place the source names, even when the journey looks odd. Lü Boshe's farm is at Chenggao, back toward the capital Cao Cao is fleeing: show the ride and explain it in the note.
- Put them where the novel puts them and mark the force `literary`. Keep the other armies where the records have them. If the novel gathers people whom the records place apart, show only those who act in the scene. If a figure's documented position conflicts with it, add a conflict entry so the note can explain it.

## Is the march possible?

Add `days` to a route when the dates allow it. No reliable marching rate for Han armies has been found, so these are rough guides from other pre-modern armies:

| Force | Look again above |
|---|---|
| Infantry with baggage | about 17 km a day |
| Cavalry, boats, forced marches | no reliable figure: find a source for the journey |

A fast march is a question, not an error. Forced marches happened, and the sources usually remark on them. Check the dates and the distance, then cite the passage that explains the speed or mark the timing `disputed`.

## Common mistakes

| Mistake | Fix |
|---|---|
| Commander leaves before the event the annals put first | Check the position table against event `order` |
| Caption names one leader, the map another | Put the person acting in the caption first in `commanders` |
| Credited killer missing from the map | Add them with their own force or in the attacking force |
| Loser already `routed` as the shot opens | Start `holding`, end `routed` |
| Territory changes at the start of the campaign | Tie it to its event |

Next: `reviewing-a-scenario`.

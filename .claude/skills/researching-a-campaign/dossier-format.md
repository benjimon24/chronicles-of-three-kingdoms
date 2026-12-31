# Dossier format

One JSON file per chapter: `docs/scenarios/<chapter-id>/dossier.json`. [example-dossier.json](example-dossier.json) is a small one that passes the checker: copy its shape.

IDs are short, stable and unique within their section. Reuse the app's IDs for chapters, characters and places. Coordinates are `[longitude, latitude]`.

`evidence` is one of the app's labels: `documented`, `disputed`, `reconstructed`, `literary` (from the novel, or our own dramatization), `unknown`.

## Research

| Section | Fields |
|---|---|
| `chapterId`, `title` | `title` is `{en, zh}` |
| `sources[]` | `id`, `work`, `kind` (`records`, `commentary`, `novel`, `scholarship`), `locator`, `url` |
| `people[]` | `id`, `name {en, zh}` |
| `events[]` | `id`, `order` (number), `date {label, western, certainty}` (certainty is `exact`, `approximate`, `disputed` or `unknown`), `place`, `people[]`, `summary`, `basis` (`records` or `novel`), `evidence`, `citations[]` |
| `conflicts[]` | `id`, `eventIds[]`, `novel`, `records`, `uses` (`novel` or `records`), `reason` |
| `quotes[]` | `id`, `zh`, `en`, `speaker`, `listener`, `occasion`, `famous`, `citation` |

A citation is `{sourceId, passage, checked}`. `passage` is the Chinese text that supports the claim. `checked` is true only after opening it. Use `…` to join separate parts of one passage. A quote's `speaker` is a person's ID, `narrator` for the novel's own verse, or `saying`.

## Story

`moments[]`: `id`, `order`, `title {en, zh}`, `turn`, `cast[]`, `shots[]`, and `noQuoteReason` when no shot has a quote.

- `turn`: `{decider, choice, cost, costShotId}`. `costShotId` may name a shot in a later moment. Use `costLater` instead, with a short description, when the cost lands outside this dossier.
- `cast[]`: `{personId, wants, fears, knows, doesNotKnow}`

Each shot:

| Field | Meaning |
|---|---|
| `id` | `<moment>-<number>` |
| `focus` | the person whose shot it is |
| `introduces[]` | for a shot that introduces people: their IDs, one to three. Their faces fill the screen. Use the ID `who-<person>` |
| `label`, `caption` | `{en, zh}` |
| `seconds` | 6 to 9 for most shots |
| `eventIds[]` | events it shows |
| `quoteId` | the line from `quotes` spoken here, if any. Our own dialogue is in quotation marks without one |
| `kills[]` | `{killer, victim, basis}`, with basis `novel`, `records` or `dramatized` |
| `evidence`, `note` | a note is required unless the shot is `documented` |

Label the shot by the main thing it shows. When it mixes documented and literary parts, the note says which is which.

## Map

Each shot's `map`:

- `forces[]`: `id`, `commanders[]` (the person acting in the caption first), `factionId`, `kind` (`infantry`, `cavalry`, `navy`, `supply`, `garrison`), `start` and `end` as `{place, coordinates, status}`, `routeId` if it moves, `movedOffscreen` if it starts somewhere new, `evidence`. When no source names a leader, leave `commanders` empty and explain in `unnamedLeader`.
- `routes[]`: `id`, `kind` (`march`, `raid`, `naval`, `retreat`, `flank`), `waypoints[]`, `basis` (`documented`, `reconstructed`, `literary`), `days` if known, `overMountains` with the reason when the real road does climb a range
- `clashes[]`: `attackerId`, `defenderId`, `place`. Add `sameFactionReason` when both sides share a faction ID, as Dong Zhuo and the coalition do in the app.
- `territory[]`: `area`, `to`, `eventId`
- `places[]`: `{name {en, zh}, coordinates}`, towns and passes to name that the atlas has no marker for
- `frame[]`: extra `[longitude, latitude]` points the camera keeps in view
- `newView`: `true` when the camera should cut to a new view instead of sharing the last scene’s
- `leaves[]`: people who were on the map in the last shot and have left the story for now. Everyone else in the field stays on the map while their place is in view.

Statuses: `marching`, `holding`, `raiding`, `besieging`, `retreating`, `routed`, `sailing`, `stationed`.

Reuse a force's `id` from shot to shot so the checker can follow it.

## Review

`findings[]`: `id`, `shotIds[]`, `problem`, `status` (`open`, `fixed`, `accepted`), `resolution`.

## Into the app

A dossier doesn't play on its own. It needs a scenes file (sides, territory, dates), a cast file and a film file, as `src/data/caoCaoScenes.ts`, `src/data/caoCaoCast.ts` and `src/engine/caoCaoFilm.ts` do for the third chapter.

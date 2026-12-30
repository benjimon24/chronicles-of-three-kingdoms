

| ROLLING DESIGN PLAN  •  LIVING DOCUMENT  •  VERSION 1.0 Chronicles of the Three Kingdoms Interactive Historical Timeline, Chapter-Level Atlas & Faction/Character Explorer (184 CE – 280 CE) |  |  |
| ----- | :---: | :---: |
| **CAO WEI  •  BLUE** | **SHU HAN  •  GREEN** | **EASTERN WU  •  RED** |

| STATUS | DATE CREATED | TARGET FORMAT | SCOPE |
| :---- | :---- | :---- | :---- |
| **Version 1.0 (Rolling Draft)** | **December 23, 2026** | **Interactive Web App (Next.js / MapLibre)** | **184 CE – 280 CE (Eras, Chapters and Story Moments)** |

# **01  Product Vision & Release Scope**

## **1.1  Core concept**

Chronicles of the Three Kingdoms is an interactive, atlas-first web application exploring the fall of the Han Dynasty and the Three Kingdoms period (184–280 CE) one story moment at a time. A map of China, campaigns, changing factions, character dossiers and narrative perspectives bring the chronicle to life. Romance of the Three Kingdoms is the default story experience, with clearly labeled historical comparisons.

## **1.2  Audience and product principles**

A free public educational and entertainment experience for newcomers and enthusiasts. Prioritize a polished visual experience, reliable architecture and historical accuracy over release speed. Desktop-first; progressively improve tablet and mobile support. No initial monetization.

## **1.3  Initial release**

Build the reusable foundational engine and one fully featured vertical slice: Battle of Guandu (200 CE). Expand the chronicle incrementally after validating the foundation and content pipeline; see the implementation roadmap.

| Core Architectural Shift in This Iteration Every major point on the master timeline now acts as its own expandable Chapter. Clicking into a Chapter opens a dedicated sub-timeline highlighting the key moments, tactical decisions, and turning points within that campaign or era, while keeping historical figures grouped by faction and consistently color-coded across the entire UI. |
| :---- |

# **02  Visual Identity & Presentation**

## **2.1  Art direction**

Use a modern, dark, minimalist atlas with illustrated 2D terrain, mountains, rivers and cities. Portraits use consistent semi-realistic digital illustrations. Character and place names are bilingual: romanized names alongside Traditional Chinese (e.g., Zhuge Liang / 諸葛亮).

## **2.2  Faction color system**

Faction colors link territory polygons, army paths, chapter badges, timeline nodes and character dossiers so users can read a complex multi-faction moment at a glance. Use the following palette as the initial reference; faction identities and affiliations remain dependent on the selected moment.

| Faction | Primary Color | Hex / Soft Tint | Usage Across UI |
| :---- | :---- | :---- | :---- |
| **Cao Wei (魏)** | **Blue** | 1D4ED8  /  DBEAFE | Territory fill, arrow paths, Wei timeline markers, blue character cards |
| **Shu Han (蜀漢)** | **Green** | 15803D  /  DCFCE7 | Territory fill, arrow paths, Shu timeline markers, green character cards |
| **Eastern Wu (東吳)** | **Red** | B91C1C  /  FEE2E2 | Territory fill, arrow paths, Wu timeline markers, red character cards |
| **Han / Early Warlords** | **Amber / Gold** | B45309  /  FEF3C7 | Imperial territories, Yellow Turbans, Dong Zhuo, Yuan Shao, early chapters |

# **03  Interactive Atlas & Navigation**

## **3.1  Full-map layout and chapter focus**

Display the geographic silhouette of China, anchored by the Yellow and Yangtze rivers, from the Hexi Corridor and northern steppes/Liaodong through the Sichuan Basin, Yunnan/Nanzhong, Lingnan/Jiaozhi coast, Hainan and Taiwan. Use the MapLibre terrain atlas, rather than a fixed SVG canvas.

Entering a chapter automatically zooms to its relevant region; provide a return-to-full-map control. Adapt map detail from national to regional to local scale, progressively revealing smaller settlements, landmarks, roads and battle detail.

## **3.2  Layer system**

Independently toggle illustrated terrain and rivers; faction territories and borders; cities and settlements; ancient Han administrative boundaries; mountain passes and strategic landmarks; army movements and campaign routes; modern boundaries for geographic reference; and diplomatic alliances and rivalries. Dedicated trade routes and supply lines are outside the current scope.

Use defined borders where supported by evidence, and faded or hatched areas where territorial control is uncertain or disputed. Do not represent reconstructed boundaries as exact historical facts.

## **3.3  Campaigns and synchronized navigation**

Smoothly animated polygons illustrate changes in territorial control. Directional curved paths visualize campaigns, troop movements and naval crossings. Support both manual step-by-step exploration and automatic animated playback, synchronized with the selected timeline moment.

The master timeline scrubber spans 184–280 CE, with eras, chapters and flexible story moments. Support guided playback, keyboard navigation, free selection of any event or year, and a chapter-focused sub-timeline. Faction and figure filters provide focused exploration without changing the shared chronology.

## **3.4  Context panel**

A right-side context and dossier panel adapts between chapter overview, story-moment breakdown, character, faction and location profiles, and related history/romance comparisons. Keep the map, timeline and panel synchronized; provide accessible alternatives to information conveyed only through the map.

# **04  Historical World State & Entity Exploration**

## **4.1  Shared timeline state and dynamic affiliations**

The selected timeline moment is the shared source of truth for maps, characters, factions and relationships. Character status, titles, allegiances and relationships evolve; factions emerge, change control, merge, collapse or transition into successor states. All views update together when the timeline advances. Use the historically appropriate faction identity at each moment.

Cover all significant warlords, independent factions, imperial forces and successor states—not just Wei, Shu and Wu. Primary faction grouping in the reference roster is not a permanent allegiance.

## **4.2  Character dossiers and discovery**

Provide comprehensive biographies, achievements, personal timelines, relationships, personality, family, titles, notable possessions and literary portrayals where supported by evidence. Character cards use their relevant faction accent and tint.

Profiles default to chronological discovery, revealing only information available through the selected moment. A full biography toggle reveals the complete life story without altering the main timeline or map state. Historical comparisons respect the user's spoiler preference.

## **4.3  Relationships and following**

An interactive relationship graph evolves with the selected moment. Users can follow multiple characters or factions at once, highlighting their activities throughout the chronicle. The faction → figure filter narrows the available figures; selecting one highlights relevant locations and chapters and opens the dossier.

## **4.4  Location dossiers**

Detailed location profiles include ownership history, associated characters, relevant battles and strategic significance. Cross-link people, factions, places and events so users can investigate context without losing their current moment.

## **4.5  Initial historical figure roster**

The existing grouped roster below is a starting content inventory. It uses familiar faction associations for easy reference; actual affiliations and historical details will be subject to temporal modeling and editorial verification.

| CAO WEI (BLUE) |  |  |
| :---- | :---- | :---- |
| **Cao Cao** | *Chancellor / Warlord* | Unifies northern China after Guandu; establishes the political and military foundation of Wei. |
| **Sima Yi** | *Grand Tutor / Strategist* | Defends Wei against Zhuge Liang's northern expeditions; seizes power in the Gaoping Tombs incident. |
| **Zhang Liao** | *General* | Commands the famous defense of Hefei against Sun Quan's massive Wu army. |
| **Xiahou Dun / Cao Pi** | *General / First Emperor* | Cao Pi formally ends the Han Dynasty in 220 CE and establishes the state of Cao Wei. |
| **Deng Ai / Zhong Hui** | *Generals* | Lead the decisive 263 CE western campaign that brings down Shu Han. |

| SHU HAN (GREEN) |  |  |
| :---- | :---- | :---- |
| **Liu Bei** | *Founder / Emperor* | Traces lineage to the Han; builds Shu Han from humble beginnings through Yi Province. |
| **Zhuge Liang** | *Chancellor / Master Strategist* | Architect of the Longzhong Plan, Sun-Liu alliance, and the Northern Expeditions. |
| **Guan Yu** | *General* | Renowned for loyalty and martial prowess; oversees Jing Province before his fall in 219 CE. |
| **Zhang Fei / Zhao Yun** | *Generals* | Core pillars of Shu's military campaigns from Changban through Hanzhong. |
| **Jiang Wei** | *General* | Carries on Zhuge Liang's Northern Expeditions during Shu Han's final decades. |

| EASTERN WU (RED) |  |  |
| :---- | :---- | :---- |
| **Sun Quan** | *Founder / Emperor* | Inherits Jiangdong from his brothers; balances diplomacy and warfare across the Yangtze. |
| **Zhou Yu** | *Grand Commander* | Orchestrates the allied fire-attack victory at Red Cliffs (208 CE). |
| **Lu Xun** | *Grand Commander* | Defeats Liu Bei's invasion at Xiaoting (Yiling) using strategic retreat and fire. |
| **Lu Su / Lu Meng** | *Chief Commanders* | Lu Su champions the Sun-Liu alliance; Lu Meng executes the surprise capture of Jing Province. |
| **Gan Ning / Taishi Ci** | *Generals* | Key naval and vanguard commanders guarding the eastern frontier. |

| LATE HAN & EARLY WARLORDS (AMBER) |  |  |
| :---- | :---- | :---- |
| **Zhang Jue** | *Rebel Leader* | Leads the Yellow Turban Rebellion (184 CE) that shatters Imperial stability. |
| **Dong Zhuo** | *Warlord / Regent* | Seizes Luoyang and the boy emperor, triggering the anti-Dong Zhuo coalition. |
| **Lu Bu** | *Warlord / Warrior* | Betrays both Ding Yuan and Dong Zhuo; briefly contests Central China. |
| **Yuan Shao** | *Northern Warlord* | Commands the largest army in the north before his decisive defeat at Guandu (200 CE). |

# **05  Chronicle Structure & Content Blueprint**

## **5.1  Timeline hierarchy and coverage**

Master Chronicle → Era → Chapter → Story Moment. Every major event opens into a chapter; each chapter contains as many moments as its narrative and historical significance warrants. The long-term goal is a comprehensive retelling of Romance of the Three Kingdoms, covering smaller events and character arcs without requiring exhaustive coverage of every original novel chapter.

Cover military campaigns and battles; political intrigue and betrayals; personal stories and rivalries; diplomacy and alliances; legendary and fictionalized episodes; births, deaths, promotions and succession. Economic, cultural and civilian developments are not dedicated coverage categories.

## **5.2  Narrative paths**

Each event includes a main narrative and selectable perspectives of participating factions, all sharing the same event and timeline state. Link to its corresponding original novel chapter or chapters; an integrated reader is not required. The chronicle supports guided chronological storytelling and unrestricted exploration.

## **5.3  Initial chapter outline**

The following 13-chapter table is an initial planning blueprint, not a fixed limit or verified historical dataset. Era boundaries and the expanded chapter inventory are to be developed. Individual events, faction names, chronology, details and map focuses must be verified and refined before publication. Chapter 04 (Guandu) is the first implementation priority.

| Ch. / Year | Chapter Title & Map Focus | Primary Faction | Sub-Timeline Key Moments (Flexible) |
| :---- | :---- | :---- | :---- |
| **Ch. 01**184 CE | **Yellow Turban Rebellion***Focus: North & Central Plains* | **Han / Warlords** | • Zhang Jue's Way of Great Peace launches coordinated uprisings across eight provinces.• Han court authorizes regional governors to raise private armies.• Imperial generals (including Cao Cao, Sun Jian, and Liu Bei) rise to prominence. |
| **Ch. 02**189–191 CE | **Dong Zhuo & The Coalition***Focus: Luoyang & Hulao Pass* | **Han / Warlords** | • Imperial succession crisis erupts in Luoyang; ten attendants clash with He Jin.• Dong Zhuo marches into the capital, deposes Emperor Shao, and installs Emperor Xian.• Yuan Shao leads the Coalition; Luoyang is burned and the court moves to Chang'an. |
| **Ch. 03**194–199 CE | **Rise of the Warlords***Focus: Central Plains & Jiangdong* | **Wei / Wu / Warlords** | • Cao Cao rescues Emperor Xian and moves the imperial court to Xuchang (196 CE).• Sun Ce sweeps through Jiangdong to lay the foundations of Eastern Wu.• Lu Bu is defeated and executed at Xiapi (198 CE); Yuan Shao absorbs Gongsun Zan. |
| **Ch. 04**200 CE | **Battle of Guandu***Focus: Yellow River Front* | **Cao Wei (Blue)** | • Yuan Shao amasses over 100,000 troops south of the Yellow River.• Cao Cao holds the defensive line at Guandu while outnumbered.• Night raid on Yuan Shao's supply depot at Wuchao shatters the northern army. |
| **Ch. 05**208 CE | **Battle of Red Cliffs (Chibi)***Focus: Middle Yangtze* | **Shu (Green) & Wu (Red)** | • Cao Cao marches south to unify China after securing Jing Province.• Zhuge Liang and Lu Su forge the Sun-Liu alliance against Wei.• Zhou Yu and Huang Gai unleash the fire-ship attack, halting Wei's southern expansion. |
| **Ch. 06**214 CE | **Liu Bei Takes Yi Province***Focus: Sichuan Basin (Chengdu)* | **Shu Han (Green)** | • Following Pang Tong's counsel, Liu Bei enters Shu to assist Liu Zhang.• Conflict erupts; Pang Tong falls at Fallen Phoenix Slope.• Zhuge Liang, Zhang Fei, and Zhao Yun reinforce from Jing; Chengdu surrenders. |
| **Ch. 07**219 CE | **Hanzhong & Fall of Jing***Focus: Hanzhong & Jing Province* | **Wei / Shu / Wu** | • Liu Bei defeats Xiahou Yuan at Mount Dingjun and claims Hanzhong.• Guan Yu floods Wei's seven armies at Fancheng, alarming Cao Cao.• Lu Meng executes a stealth crossing of the Yangtze; Wu captures Jing and Guan Yu falls. |
| **Ch. 08**220–223 CE | **Three Emperors & Yiling***Focus: Luoyang, Chengdu, Jianye* | **All Three Factions** | • Cao Pi compels Emperor Xian to abdicate (220 CE), establishing Cao Wei.• Liu Bei (221 CE) and Sun Quan (222/229 CE) formally claim imperial sovereignty.• Lu Xun halts Liu Bei's revenge campaign at Xiaoting (Yiling) with fire attacks. |
| **Ch. 09**225 CE | **Southern Campaign (Nanzhong)***Focus: Yunnan / Nanzhong* | **Shu Han (Green)** | • Zhuge Liang marches south to stabilize Shu's rear border before challenging Wei.• Meng Huo is captured and released seven times to win genuine allegiance.• Regional tribes pledge loyalty, securing resources and troops for Shu. |
| **Ch. 10**228–234 CE | **Zhuge Liang's Northern Expeditions***Focus: Wei-Shu Border (Qishan)* | **Shu (Green) vs. Wei (Blue)** | • Ma Su loses the vital supply route at Jieting, forcing the First Expedition to retreat.• Sima Yi takes command of Wei's western defenses and refuses open battle.• Stalemate ends at the Wuzhang Plains as Zhuge Liang dies from exhaustion (234 CE). |
| **Ch. 11**249 CE | **Incident at Gaoping Tombs***Focus: Luoyang* | **Cao Wei (Blue)** | • Regent Cao Shuang accompanies Emperor Cao Fang to the imperial tombs.• Sima Yi stages a swift coup inside Luoyang, seizing the armory and city gates.• The Sima clan takes de facto control of Wei, paving the way for the Jin Dynasty. |
| **Ch. 12**263 CE | **Fall of Shu Han***Focus: Sichuan Basin* | **Cao Wei (Blue) vs. Shu (Green)** | • Jiang Wei holds the mountain pass at Jiange against Zhong Hui's main army.• Deng Ai marches a daring flanking force through the Yinping mountain wilderness.• Appearing near Chengdu, Deng Ai compels Liu Shan's peaceful surrender. |
| **Ch. 13**280 CE | **Conquest of Wu & Reunification***Focus: Lower Yangtze (Jianye)* | **Jin / Ex-Wei vs. Wu (Red)** | • Jin constructs a massive fleet along the upper Yangtze under Wang Jun.• Six-pronged amphibious assault breaks Wu's river chains and defenses.• Sun Hao surrenders Jianye, ending nearly a century of division. |

# **06  Narrative, History & Research Standards**

## **6.1  Storytelling and alternate accounts**

The Romance of the Three Kingdoms is the default narrative. Use a hybrid of engaging storytelling and structured historical information. Adapt dialogue and dramatic scenes from the novel while clearly labeling literary material; never imply that invented dialogue is documented history.

A dedicated History vs. Romance tab provides contextual comparisons for selected events and characters, explains differences between literary embellishment and historical evidence, and offers a searchable collection of comparisons. Respect chronological discovery and spoiler preferences in these views.

## **6.2  Research and citation policy**

Use classical Chinese historical texts with modern academic scholarship. The novel remains the primary narrative source; historical comparisons draw on Records of the Three Kingdoms and its annotations, Zizhi Tongjian and relevant research. Specific editions and translations require selection.

Provide claim-level citations for significant historical assertions, with expandable source details and precise passage locators where available. Clearly distinguish documented, disputed, reconstructed or estimated, literary or fictionalized, and unknown information. Present competing historical accounts and explain disagreements where the evidence permits.

Support exact dates, months, seasons, years and approximate ranges according to the evidence. Distinguish narrative order from what can be historically established; do not invent precision.

## **6.3  Language and editorial workflow**

Write explanations in English with expandable original Classical Chinese excerpts and translations where relevant. Use AI-assisted research and writing, with source verification and editorial review before publication. Respect the licensing of sources, translations and assets; unverified generated claims must not be published as established facts.

# **07  Technical Architecture & Engineering Standards**

## **7.1  Approved technology stack**

Application: Next.js, React, TypeScript and Tailwind CSS. Map and relationship visualization: MapLibre GL JS and React Flow. Client state: Zustand. Data and validation: PostgreSQL with PostGIS and Zod. Editorial content: Markdown/MDX. Testing: Vitest and Playwright. Workspace: pnpm and Turborepo.

## **7.2  System design and data model**

Use a modular monolith in a TypeScript monorepo. A shared Historical World Engine exposes typed temporal, geospatial, relationship and narrative resolvers so that map, timeline, dossiers, faction state and comparisons stay consistent. Temporal records and historical events are authoritative; derive snapshots only where profiling justifies them.

Model characters, factions, locations, events, relationships, territories, narratives, claims, sources, eras and chapters with stable entity IDs, bilingual names, flexible historical dates, source locators, evidence classifications, narrative variants and time-varying affiliations, titles, relationships and territorial control.

Store structured records in PostgreSQL/PostGIS and version-controlled narrative content in Markdown/MDX. Use Zod schemas, repeatable imports and automated validation of required fields, references, chronology, source and licensing metadata. Developers manage content through Git; adding a chapter should not require modifying application code.

## **7.3  Proposed repository layout**

apps/web — Next.js interface and server endpoints.

packages/domain — shared types, entity schemas and validation; packages/world-engine — temporal resolution and shared selectors; packages/data — database access, migrations and imports.

packages/content — narrative content and validation; packages/ui — reusable components and design tokens; packages/geo — map styles, geometry and geospatial utilities.

Place unit and integration tests alongside their packages and end-to-end tests with the web application. This repository layout is a starting proposal, not a fixed constraint.

## **7.4  Quality and operations**

Prototype MapLibre against the illustrated terrain aesthetic before producing map assets. Test deterministic state transitions, ambiguous dates, backward/forward timeline navigation and spoiler filtering with Vitest; test complete user journeys with Playwright. Require CI, accessibility, keyboard support, reduced motion, map-independent information, responsive behavior and error handling.

Recommended operating defaults: managed hosting and database, deployment automation and backups. Anonymous exploration with local preferences is the proposed MVP default; accounts and cloud synchronization may follow. Vendor selection and account timing remain open.

# **08  Implementation Roadmap**

The first release is a feature-complete Battle of Guandu (200 CE) vertical slice on top of the reusable chronicle engine. The complete 184–280 CE chronicle is the long-term product. The following dependency-ordered milestones are proposed engineering work, with quality gates rather than committed dates or estimates.

## **M0 — Project foundation and technical spikes**

Initialize the pnpm/Turborepo workspace, Next.js app, TypeScript, Tailwind, linting, formatting, CI, Vitest and Playwright. Establish design tokens, accessibility baseline and architecture decision records. Prototype illustrated terrain, historical polygons and uncertain boundaries in MapLibre.

**Exit gate:** Reproducible local setup, passing CI and reviewed map prototype.

## **M1 — Historical domain and content pipeline**

Implement PostgreSQL/PostGIS migrations, seed/import tooling, Zod schemas, stable IDs, bilingual names, flexible dates, claim/source metadata, narrative variants and temporal records. Validate the Git-managed Markdown/MDX pipeline, relationships, chronology and licensing metadata.

**Exit gate:** Repeatable imports, referential integrity and fixture-based validation.

## **M2 — Historical World Engine**

Implement deterministic state resolution for selected moments: characters, titles, statuses, affiliations, relationships, faction evolution and territorial control. Expose typed selectors, enforce consistent spoilers, and add snapshots only when profiling warrants them.

**Exit gate:** Regression tests for transitions, ambiguous dates, backward and forward navigation, and spoiler leakage.

## **M3 — Atlas and chronicle experience**

Build the desktop shell and synchronize map layers, uncertain borders, semantic zoom, chapter focus/reset, event markers, campaign playback/manual stepping, timeline hierarchy and faction/character filters. Include keyboard navigation, reduced-motion support and accessible alternatives.

**Exit gate:** A fixture chapter supports overview-to-local exploration with all views synchronized.

## **M4 — Character, faction and location exploration**

Implement comprehensive dossiers, dynamic relationship graphs, personal and location timelines, multi-character/faction following, bilingual labels, contextual links, the full-biography toggle and contextual History vs. Romance comparisons with a searchable, claim-cited collection.

**Exit gate:** End-to-end journeys across entities preserve timeline state and spoiler preferences.

## **M5 — Guandu vertical slice and editorial review**

Research and build a coherent Guandu chapter with Cao Cao and Yuan Shao faction perspectives, supporting characters, locations, political context, literary episodes and historical comparisons. Define story moments only after source review. Produce consistent portraits and reviewed map reconstructions; verify original Chinese excerpts, translations, editions and licensing.

**Exit gate:** Complete guided and free exploration, reviewed citations and uncertainty labels, no broken references and representative automated tests.

## **M6 — Quality gate and public release**

Profile map rendering and state queries; improve accessibility, responsiveness, error handling, SEO and security. Establish backups and deployment automation. Launch the free public desktop-first vertical slice with clear coverage boundaries. Anonymous local preferences are a proposed initial default.

**Exit gate:** Agreed browser/device checks, passing CI and editorial review, operational readiness, and no unresolved release-blocking defects.

## **M7 — Expand the chronicle**

Define era boundaries and a comprehensive chapter inventory. Add chapters incrementally through the validated content pipeline, prioritizing continuity and source quality. Expand maps, dossiers and comparisons, improve tablet/mobile coverage and add optional accounts when justified. Maintain backward compatibility of entity IDs and content schemas.

**Ongoing gate:** Each new chapter meets the same content, interaction and quality standards as the vertical slice.

# **09  Remaining Decisions**

The product decisions from the design rounds are incorporated above. The following items remain open for implementation or editorial discovery; the roadmap is not a delivery commitment.

## **9.1  Content and historical research**

Select source editions and resolve translation rights; determine the exact Guandu story moments after research; define era boundaries and the expanded chapter inventory.

## **9.2  Engineering and release**

Select hosting and database vendors, confirm reliable/appropriately licensed map asset sources, agree performance targets and supported browser/device criteria, and determine if and when optional accounts and cloud synchronization should be delivered.

No effort estimates or delivery dates have been approved.
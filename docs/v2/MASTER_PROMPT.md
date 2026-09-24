# CHLOE SU SCHOOL V2 — FINAL MASTER PROMPT

## 0. ROLE OF THIS DOCUMENT

This is the single source of truth for the CHLOE SU SCHOOL V2 build.

Use this document together with:
1. Approved Partner assets in `01_CHARACTERS/`
2. Page reference images in `02_PAGE_REFERENCES/`
3. The existing V1 codebase already available in this Work workspace

Priority when sources conflict:

1. This FINAL MASTER PROMPT
2. Approved Partner assets and character specs
3. Page reference images
4. Existing V1 implementation

Page reference images define visual atmosphere, composition, hierarchy and spatial feeling only. They do NOT override product rules, data rules, approved Partner appearance, or dynamic user text.

Do not invent product requirements when this document already decides them.

---

# 1. PROJECT STRATEGY

Continue from the existing V1 project in this Work workspace.

DO NOT rebuild the application from scratch unless there is a genuine technical blocker that makes reuse impossible.

Before major changes:
- create a recoverable snapshot / Git commit of the current V1 functional baseline
- preserve useful V1 learning logic
- preserve useful exercise structures
- preserve handwriting functionality if present
- preserve existing working modules where they remain compatible

V2 is a redesign and product expansion of V1, not a replacement of proven learning mechanics.

The main principle:

**Preserve the Learning Engine. Redesign the Experience Layer.**

---

# 2. TOKEN / CONTEXT EFFICIENCY

Do NOT blindly read the entire repository.

First inspect only what is necessary to understand:
- `package.json`
- application entry
- routing
- Home
- Training / Learn
- learning content structure
- quest / progress state
- persistence logic
- handwriting canvas
- existing audio code, if any
- existing backend/API/database code, if any

Then report briefly:
- what can be reused
- what conflicts with V2
- what must change
- any genuine blocker

Do not perform a broad audit.
Do not redesign product requirements.
Do not rewrite the framework merely for style preference.

If there is no genuine blocker, proceed with implementation after the narrow preflight.

---

# 3. BRAND

Brand name:

**CHLOE SU SCHOOL**

Supporting line:

**Learn · Explore · Grow · Together**

The product is not “Iris’s website”.

Iris is the first real Trainer, but the product must support other children.

Do not hardcode `Iris` anywhere in reusable product UI.

Dynamic example:

`Hi, {trainerName}!`

---

# 4. PRODUCT IDEA

CHLOE SU SCHOOL is a learning world, not a generic child SaaS dashboard.

Core experience:

**real learning  
→ learning evidence / progress  
→ Partner reacts  
→ world changes  
→ surprise / discovery / reward  
→ child and Partner grow together**

The product should feel like:

**Natural Myth × Adventure × Discovery**

Visual direction:

premium animated adventure storybook  
× handheld RPG world  
× editorial children’s design

Avoid:
- generic pastel dashboard
- endless white cards
- cheap gamification
- preschool clipart
- candy UI
- fake “app store game” styling

World first, UI second.

Use:
- spatial depth
- foreground / midground / background
- warm light
- restrained magic
- natural texture
- atmospheric environmental storytelling

---

# 5. TRAINER PROFILE SYSTEM

The product must support multiple children.

A child is a **Trainer**.

## First-time flow

Invite Code
→ New Trainer
→ ask for name or nickname
→ create server-side Trainer identity
→ First Clearing
→ choose Partner
→ hatch
→ Home

The name field is a display name / nickname.

Do not require:
- legal full name
- email
- phone number

Do not use the nickname itself as the unique account identifier.

Create a server-generated unique Trainer ID.

The architecture must support cross-device access.

A lightweight recovery mechanism may use:
- Adventure Code
- PIN

Do not build a complex OAuth / parent-account ecosystem in the first release.

If multiple Trainers exist for the same access context, support a simple:

**Who’s learning today?**

profile selector.

Each Trainer must have independent:
- trainerName
- selected Partner
- Partner stage
- bond date
- learning progress
- item mastery
- retest schedule
- world progress
- collected items
- settings

---

# 6. INVITE MODEL

New Trainers should enter through an invite-code flow.

Do not make the first release an unrestricted public child-registration platform.

The invite mechanism can remain simple in V2.

---

# 7. PARTNER MODEL

There are exactly three starter Partners:

## STAR
Theme: **Exploration**

Developmental arc:
curiosity → observation → inquiry → discovery → understanding

STAR is not “the smart one”.
Its deeper arc is learning to turn scattered curiosity into purposeful exploration.

## ROOT
Theme: **Resilience**

Developmental arc:
stability → persistence → adjustment → resilience → support

ROOT is not simply “never give up”.
Its deeper idea is:
when one path does not work, adjust, re-root and continue.

## FLAME
Theme: **Courage**

Developmental arc:
fear → attempt → choice → courage → responsibility

Courage means:
being afraid and still taking the next meaningful step.

---

# 8. CONNECTION / KINDNESS

Connection and kindness are a world ethic, not a fourth starter.

Core idea:

**connection without losing yourself**

Do not create a fourth Partner for this concept.

---

# 9. PARTNER RELATIONSHIP

Trainer = child.

Partner = the child’s single long-term bonded companion.

Residents = NPC/world inhabitants, not owned pets.

Other Trainers = future real users.

The Home should feature only the selected Partner as the primary companion.

Residents may appear later, but must not confuse the relationship hierarchy.

Do not treat Partners as interchangeable skins.

---

# 10. APPROVED PARTNER ASSETS ARE CANONICAL

Use the exact approved assets from:

`01_CHARACTERS/STAR/`  
`01_CHARACTERS/ROOT/`  
`01_CHARACTERS/FLAME/`

Each Partner folder contains the approved asset package.

Do NOT:
- redraw
- reinterpret
- recolor
- convert into generic SVG mascot art
- replace with emoji
- generate a similar creature
- use approximations from page-reference images

The character spec defines the design rules.

The approved PNGs define actual appearance.

---

# 11. PARTNER GROWTH

V2 supports:

Egg → LV1 → LV2

Do not build LV3 yet.

Evolution must not be conceptualized as raw XP only.

The data model should allow future growth to incorporate:
- meaningful learning completion
- consistency
- self-correction
- mastery
- exploration
- milestones

For the first implementation, a deterministic testable trigger is acceptable.

---

# 12. NO PUNISHMENT-BASED PARTNER CARE

The Partner must never punish a child for not studying.

Do not implement:
- hunger caused by inactivity
- sickness
- crying due to missed study
- affection loss
- disappearance
- guilt-based reminders

The relationship is supportive.

Growth is shared, not coercive.

---

# 13. FIRST CLEARING

Reference folder:

`02_PAGE_REFERENCES/01_FIRST_CLEARING/`

Core question:

**Who would you like beside you?**  
**你想和谁一起出发？**

This must be a continuous immersive environment, not three SaaS cards.

Spatial feeling:
- STAR egg: open / elevated / sky / blue-violet atmosphere
- ROOT egg: roots / moss / green-gold atmosphere
- FLAME egg: stone / ember / warm fire atmosphere

Interaction flow:
- quiet world load
- subtle egg ambient motion
- hover/focus wakes the local environment
- click focuses egg
- short origin / philosophy preview
- Back / Choose
- confirm
- hatch sequence
- approved LV1 Partner appears
- save Partner and bond date
- enter Home

The starter choice is NOT a personality test.

Do not label the child based on their Partner choice.

---

# 14. HOME

Reference folder:

`02_PAGE_REFERENCES/02_HOME/`

The approved Home direction is:
cozy treehouse / study observatory / warm adventure base.

Possible visual elements:
- warm golden light
- scenic valley
- desk
- map
- books
- telescope
- plants
- quest strip
- distant world landmarks

The actual Partner displayed must use the approved Partner asset.

Do not duplicate the Partner as both “Partner card” and scene character.

The Partner should feel physically present in the space.

Home greeting:

`Hi, {trainerName}!`

Never hardcode Iris.

Home should gradually change in response to real learning.

Examples of world changes:
- lamp lights
- plant grows
- map fragment appears
- artifact appears
- book collection changes
- new path becomes visible
- small environmental detail unlocks

First implementation only needs ONE complete, visible, persistent world-change example.

---

# 15. TRAINING

Reference folder:

`02_PAGE_REFERENCES/03_TRAINING/`

Training should feel like a magical study desk / research station while remaining calm and readable.

The learning experience must remain professional.

Shared shell can support:
- English
- Chinese
- Mathematics
- Reading

Core interaction may include:
- progress
- current target
- Listen
- handwriting canvas
- Clear
- Undo
- Done
- Hint 1
- Hint 2
- feedback state
- Partner reaction

The Partner must not obstruct the learning task.

---

# 16. PEDAGOGICAL CORE

Do not turn real learning into superficial game clicking.

Core learning sequence:

**SEE / HEAR  
→ THINK  
→ RETRIEVE  
→ WRITE / ANSWER  
→ CHECK  
→ RETRY  
→ SPACED RETEST  
→ MASTER**

Support ladder:

Independent  
→ Hint 1  
→ Hint 2  
→ Reveal  
→ Retry later

Mastery states:

- NEW
- TRAINING
- RETEST
- MASTERED

Child-facing language can use:

**GETTING STRONGER**

instead of technical labels when appropriate.

---

# 17. HANDWRITING IS CORE EVIDENCE

Handwriting must not be replaced by multiple choice.

Support:
- Apple Pencil
- touch
- mouse

Canvas controls:
- Clear
- Undo
- Done

OCR is not required for the first V2 implementation.

After submission, support a self-check flow:

child’s writing  
+ correct target  
→ child self-rates:

- Got It
- Almost
- Try Again

The child’s own self-monitoring is part of the learning design.

---

# 18. SPACED RETEST

Initial V2 review logic:

- first wrong → review next day
- wrong again → continue daily review
- first delayed correct → +2 days
- second delayed correct → +4 days
- third stable delayed correct → MASTERED
- MASTERED items may appear in occasional surprise checks

Keep this configurable.

Do not hardwire the architecture so the schedule can never change.

---

# 19. FEEDBACK LANGUAGE

Avoid shame-based red-error design.

Prefer:
- Almost
- Try once more
- Look closer
- Got it

Do not use harsh buzzer feedback for mistakes.

---

# 20. ENGLISH SPELLING

Typical Full Quest:

**10 target words**

All should eventually be retrieved / handwritten without prompt.

Practice Mode:
- one-by-one
- immediate feedback

Challenge Mode:
- 10 continuous
- review afterward

Quick Quest:
- about 5 high-priority / retest items

Quick Quest does NOT count as Full Quest.

Existing Iris words may be used as seed/sample content, but must NOT be permanently hardcoded into reusable UI.

Examples of existing seed content include weekly and historical spelling items already present in project materials.

The architecture must support replaceable weekly content.

---

# 21. CHINESE

Typical Full Quest:

about **16–21 target words**, commonly around 20.

All should ultimately support unprompted retrieval / handwriting.

A long Chinese quest may be split:

10 items
→ short movement / Partner break
→ remaining items

Quick Quest:
about 5–8 priority / retest items

Quick Quest does NOT count as Full Quest.

Existing Iris Chinese words are seed/sample content only.

---

# 22. PINYIN LAB

Support recurring pinyin targets such as:

- ie
- ei
- ui
- iu
- üe / ue

Support targeted contrast and retrieval practice.

Do not confuse Chinese pinyin `ie / ei` with English spelling rules.

---

# 23. MATHEMATICS & REASONING

Typical Full Quest:

about **10–15 items**

Quick Quest:
about **5 items**

Content may support:
- 2-digit addition/subtraction
- 3–4 digit simple addition/subtraction
- multiplication facts 2–12
- exact division
- missing numbers
- place value to 10,000
- +/- 1 / 10 / 100 / 1000
- comparison
- ordering
- number lines
- patterns
- estimation
- impossible / cannot-be-true reasoning
- number riddles
- logic

Include some reasoning items such as:

**Think Like a Detective**

Do not reduce maths to speed arithmetic only.

---

# 24. READING

Reading remains a first-class module.

Do not over-gamify every book.

Support a future architecture capable of:
- reading log
- reading response
- comprehension
- evidence
- thinking
- recommendation
- reflection

The first V2 release does not need to implement every reading subfeature.

---

# 25. MODULE ARCHITECTURE

The first release visibly supports:

- English
- Chinese
- Mathematics
- Reading

But DO NOT hardcode the whole platform architecture so that only these four subjects can ever exist.

Future modules may include:
- Science
- Humanities
- Writing
- Wonder Lab
- other structured learning domains

Use an extensible learning-module/content model.

---

# 26. LEARNING CONTENT MUST BE DATA-DRIVEN

Weekly content must not require code edits.

Separate:

## Content definition

Example:
Week 4 English
- believe
- question
- etc.

from:

## Trainer learning record

Example:
Trainer X
- believe
- first attempt wrong
- hint used
- self-corrected
- retest due

Publishing a new week must NEVER overwrite historical learning evidence.

---

# 27. CHLOE ADMIN

Provide a separate Admin / Teacher area.

Suggested route:

`/admin`

Admin is Chloe’s working interface.

It does NOT need to look like the child adventure world.

Functionality is more important than fantasy styling.

The Admin architecture should support:

**Draft → Preview → Publish → Archive**

Content areas:
- English Spelling
- Chinese words
- Pinyin
- Mathematics
- Reading / Wonder
- future learning modules

Chloe should be able to update future weekly material without asking Codex to edit code.

Admin content changes must preserve historical Trainer records.

---

# 28. CLOUD-FIRST DATA

The website is not local-only.

It will be deployed online and used across devices.

Core Trainer data must NOT rely only on localStorage.

Persist server-side:
- Trainer profile
- Partner choice
- Partner stage
- bond date
- learning progress
- attempts
- mastery state
- retest schedule
- world state
- settings where appropriate

localStorage may be used only for appropriate local cache / temporary preferences, not as the sole source of truth for core learning data.

---

# 29. ALIBABA CLOUD DIRECTION

The product is intended for deployment on Alibaba Cloud.

Prefer the simplest reliable architecture compatible with the existing V1 stack.

Do NOT overengineer the first release.

Do not automatically introduce a large infrastructure stack such as:
- Redis
- Kubernetes
- complex microservices
- unnecessary queues
- unnecessary containers
- large CI/CD systems

unless clearly required.

A simple cloud architecture is preferred.

Use:
- server/API layer
- persistent database
- object storage for large static assets where appropriate

Partner assets, BGM and SFX are suitable for OSS-style object storage.

Database choice:
MySQL or PostgreSQL are both acceptable.

Choose based on:
- existing V1 stack
- implementation simplicity
- Alibaba Cloud deployment practicality

Do not change technology merely for prestige.

---

# 30. AUDIO

Audio is a real V2 feature.

Support:
- Background Music
- Sound Effects
- persistent user controls

Settings:
- Music volume
- SFX volume
- Mute All

Browser audio must begin only after user interaction when required by browser autoplay policy.

Use an explicit first interaction such as:

**Enter CHLOE SU SCHOOL**

then fade in audio.

---

# 31. SCENE BGM

## First Clearing
Mood:
mysterious, natural, exploratory

Possible texture:
- light piano
- celesta
- airy ambient
- natural atmosphere

## Home
Mood:
warm, safe, familiar

Possible texture:
- gentle piano
- soft strings
- wood ambience

## Training
Mood:
quiet, focused, low-distraction

Avoid strong rhythm.

Default music level should remain low.

---

# 32. SFX

Useful SFX:
- soft hover
- soft click
- page turn
- map unfold
- reward reveal
- self-correction cue
- Full Quest completion cue
- discovery cue

Mistakes:
- no harsh buzzer
- silence or neutral soft response

Partner sound identities:

STAR:
crystalline / celestial chime

ROOT:
warm wood / leaf / organic low chime

FLAME:
soft ember pop / crackle / rising glow

---

# 33. COPYRIGHT / AUDIO SAFETY

Do not use copyrighted Pokémon, anime, commercial game or film music.

Use:
- original
- licensed
- royalty-free
- temporary synthesized Web Audio API placeholders if needed

If final BGM files are not yet available:
build the AudioManager architecture and replaceable audio slots.

Do not block V2 implementation waiting for perfect music assets.

---

# 34. SOCIAL / LEADERBOARD

Do NOT create fake Trainers, fake rankings or fake leaderboard data.

Do not implement leaderboard in the first core release.

Do not implement:
- public child search
- stranger chat
- private messaging
- open social graph

Future real social features may use genuine user data and safe group mechanisms.

Not now.

---

# 35. BONUS GAMES

Bonus games are future extensions.

Potential future examples:
- puzzle
- word-linked snake
- matching
- logic mini-game
- humorous surprise
- learning-linked arcade mechanic

Do NOT build many mini-games in the first V2 implementation.

Games supplement learning.

They do not replace retrieval, handwriting, reasoning or reading.

---

# 36. WORLD REWARDS

Do not reduce rewards to generic points.

Possible rewards:
- map fragments
- artifacts
- collections
- environmental changes
- story fragments
- new paths
- small discoveries
- Bonus Quest

The first V2 implementation only needs ONE polished persistent world-reward example.

---

# 37. RESPONSIVE

Prioritize:
- desktop
- laptop
- tablet

Support reasonable resizing.

The product should be comfortable on iPad-class devices.

Handwriting must remain usable on touch/stylus devices.

---

# 38. IMPLEMENTATION ORDER

Follow this sequence.

## Phase 0 — V1 protection
- inspect existing project selectively
- create recoverable V1 snapshot / Git baseline
- do not destroy existing working code

## Phase 1 — Source-of-truth integration
- connect approved Partner assets
- connect page reference images
- establish asset registry
- establish Partner registry

## Phase 2 — Trainer foundation
- invite flow
- Trainer nickname
- server-generated Trainer identity
- profile persistence
- dynamic `Hi, {trainerName}!`

## Phase 3 — First Clearing
- continuous immersive scene
- three eggs
- focus / preview / choose
- hatch
- save selected Partner
- enter Home

## Phase 4 — Home
- approved visual direction
- selected Partner in the environment
- Today’s Quests
- dynamic Trainer greeting
- one visible world-state reward

## Phase 5 — Training
- preserve proven V1 pedagogy
- real retrieval task
- handwriting
- hints
- feedback
- self-check
- Partner reaction

## Phase 6 — Learning persistence
- attempts
- mastery state
- retest scheduling
- trainer-specific progress
- world state persistence

## Phase 7 — Audio
- AudioManager
- scene BGM
- SFX
- Partner sound identity
- persistent controls

## Phase 8 — Admin foundation
- `/admin`
- data-driven learning content
- Draft / Preview / Publish / Archive
- preserve historical records

## Phase 9 — Cloud readiness
- server persistence
- deployment-safe environment config
- Alibaba Cloud compatible architecture
- avoid unnecessary infrastructure complexity

## Phase 10 — QA
- verify core flow
- verify reload persistence
- verify cross-device/server persistence architecture
- verify Partner asset fidelity
- verify no hardcoded Iris
- verify no fake leaderboard data
- verify responsive training canvas
- verify audio controls
- verify admin publishing does not destroy historical learner records

---

# 39. FIRST MAGIC LOOP — DEFINITION OF DONE

The first meaningful V2 milestone is complete only when this loop works:

**Invite Code  
→ Create / choose Trainer  
→ trainer nickname  
→ First Clearing  
→ choose egg  
→ hatch approved Partner  
→ enter Home  
→ start one real Quest  
→ retrieve / write / answer  
→ check / retry  
→ Partner reacts  
→ visible world change  
→ progress persists server-side  
→ returning Trainer still has their Partner and progress**

This is more important than building many pages.

---

# 40. PRODUCT COPY RULE

Do not invent random lore, random slogans or decorative fake copy merely because it appears in an AI-generated reference image.

Use:
- actual product copy
- approved brand language
- real learning content
- real unlocked world content

If copy is not defined, use restrained placeholders and flag them for later review rather than inventing a large lore system.

---

# 41. EXISTING IRIS CONTENT

Existing Iris words, Chinese vocabulary, maths content and learning examples are valuable seed/sample content.

They should help verify the first real learning loop.

They must NOT become permanently hardcoded product curriculum.

The content model must remain replaceable and weekly-update friendly.

---

# 42. EDUCATIONAL PRINCIPLE

The product should preserve this evidence hierarchy:

Independent performance
> delayed retrieval / transfer
> prompted completion
> teacher-edited output
> adult impression

Do not treat:
- listened = learned
- immediate correct = mastered
- prompted correct = independent
- teacher correction = child ability

The product should collect meaningful evidence of:
- independent retrieval
- retry
- hint use
- self-correction
- delayed retest
- stable mastery

---

# 43. PARTNER REACTION DESIGN

Partner reactions should respond to meaningful learning behaviour, not just right/wrong.

Potential reaction triggers:
- independent correct
- self-correction
- retry after difficulty
- completing a Full Quest
- stable delayed retest
- discovery / exploration milestone

Avoid making the Partner shame the child after an error.

---

# 44. ADMIN / CHILD DATA BOUNDARY

Keep child-facing experience separate from teacher/admin management.

Child side:
- learn
- explore
- Partner
- world
- quests
- progress

Admin side:
- content publishing
- content lifecycle
- learner data management
- future review tools

Do not expose unnecessary admin controls in the child world.

---

# 45. WHAT NOT TO BUILD NOW

Do NOT spend first-release effort on:
- LV3
- public leaderboard
- fake friends
- messaging
- large multiplayer system
- complex parent dashboard
- many mini-games
- giant Explore world
- dozens of regions
- advanced AI tutor
- elaborate analytics suite
- overbuilt cloud infrastructure

First make one coherent world and one excellent learning loop.

---

# 46. FINAL ENGINEERING BEHAVIOUR

Prefer incremental modification.

Reuse working V1 code when compatible.

Rewrite only the parts that are genuinely easier to replace than adapt.

Do not delete large parts of the existing codebase before the V1 baseline is recoverable.

Do not silently change approved product rules.

Do not silently change approved Partner assets.

Do not silently reduce real learning requirements for convenience.

Run and verify the app as you work.

---

# 47. REQUIRED PRE-FLIGHT RESPONSE

Before major implementation, give a concise response containing only:

1. Existing V1 stack
2. Reusable V1 components
3. V2 conflicts that must be changed
4. Any genuine blocker
5. Immediate implementation plan for the first milestone

Do not produce a large speculative architecture essay.

If there is no genuine blocker, proceed after this pre-flight rather than waiting for more product decisions.

---

# 48. FIRST IMPLEMENTATION TARGET

The first build target is NOT “finish the entire V2”.

The first target is:

**Trainer Profile  
→ First Clearing  
→ Partner Hatch  
→ Home**

Then verify visually and functionally.

After that:

**Home  
→ one real Training Quest  
→ handwriting/retrieval  
→ Partner reaction  
→ one persistent world change**

Only after the first Magic Loop is reliable should later systems expand.

---

# 49. FINAL PRIORITY

If forced to choose between:

more features

or

one coherent world + one real Partner relationship + one excellent learning loop

choose the second.

Build CHLOE SU SCHOOL as a real learning product, not a decorative demo.

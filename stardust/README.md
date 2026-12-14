# Site guide — frame.io → main--d4c5a3af--aemcoder.aem.live

> Generated 2026-12-10 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-10. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 17 pages in `content/` (17 verified).
- **Blocks:** 34 in `blocks/`. **Redirects:** 17 rows in `stardust/redirects.tsv`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `book-end` block, and what do I re-check if I change it?"
- "Build a new `landing` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from frame.io, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/ai` contain on the old site?"
- "Where do the old URLs that changed now go?"

## Open before go-live

- Turn on analytics, tags and consent when ready: every part of `stardust/martech-contract.json` ships disabled; `stardust/martech-handoff.md` lists the steps (`scripts/martech.js`).
- Review the pages delivered with documented pixel overrides (mostly 360 px scroll-driven and spacing residuals) in `stardust/replica/gates/all-360/summary.md`.
- Decide whether the 48 out-of-scope pages linked to frame.io (features, case studies, enterprise, legal, locale roots) should be migrated in a later pass.
- Self-hosted FrameGothic / NeueMachinaInktrap fonts: confirm web-licence coverage for the new origin (register entry R-01).

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| locale alternates (help.frame.io links, footer language selector) | interim | Locale scope: interim ships the English pages only with the footer language selector links kept as on the source (owner decides localized trees) |
| tag stack: Adobe Launch (62 rules, 83 data elements) + Google Tag Manager GTM-T2RZSWS + O… | scaffolded-awaiting-owner | Owner asked to keep analytics, tags and consent: carried in stardust/martech-contract.json with every part disabled; owner enables per stardust/martech-handoff.md |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **R-01** Proprietary brand faces self-hosted as captured — deferred (`stardust/replica/inconsistency-register.md`)
- **Decision:** Decision — E2 link audit: out-of-scope targets repointed (2026-12-10) (`stardust/direction.md`)
- **Decision:** Publish: yes (owner decision, recorded 2026-12-10). (`stardust/eds-conversion-log.md`)
- **Decision:** Martech: carried, every contract part disabled (`stardust/eds-conversion-log.md`)
- **Decision:** Fonts (`stardust/eds-conversion-log.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| bentos | Bentos — reconstructive | 5 | head-after-24*, before-24*, head-mid*, text-cap*, after-80*, head-before-80*, head-before-124*, head-after-36*, before-36*, after-124*, after-0*, after-62*, head-center8*, head-wide*, head-before-0*, head-nine*, … (+5) |
| book-end | Book end — template-slotted | 17 | before-80*, before-124*, sm-before-80*, plain*, sm-before-212*, before-24*, compact*, glow-only*, narrow*, revealed*, sm-before-62*, listing* |
| calendly | Calendly — the floating "Schedule a Meeting" button, bottom right | 1 | — |
| card-grid | Card grid, editorial — reconstructive | 2 | logos*, before-62*, head-wide*, revealed* |
| carousel-touts | Carousel with touts — reconstructive | 1 | — |
| faq | FAQ — reconstructive | 7 | before-124*, after-80*, before-48*, before-80*, sm-after-80* |
| floating-video | Floating video — template-slotted | 2 | — |
| hero | Hero — template-slotted | 10 | left, cols-10*, cols-9*, middle*, covered*, video-inside*, organic*, listing* |
| hero-gradient | Hero gradient — template-slotted | 4 | screen*, cols-10*, after-24*, glass-mobile*, covered* |
| hero-image-wall | Hero image wall — reconstructive | 1 | — |
| hero-transition-v4 | Hero transition V4 — template-slotted | 2 | head-wide*, head-before-124*, head-after-24*, before-24* |
| hero-tube | Hero tube — template-slotted | 1 | — |
| logo-wall | Logo wall — reconstructive | 5 | under-wall*, compact*, covered*, after-80*, no-inset* |
| pothole | Pothole — template-slotted | 4 | dim*, dim-medium*, cols-5*, graphic-gap-24* |
| pothole-v4 | Pothole V4 — template-slotted | 3 | last*, wide*, first*, blue* |
| pricing-overview | Pricing overview — reconstructive | 2 | full* |
| pricing-table | Pricing table — reconstructive | 1 | — |
| side-by-sides | Side by sides — reconstructive over rows | 10 | after-124*, bleed, before-32*, lockup*, text-5*, body-medium*, after-80*, before-124*, title5*, joined*, glass-square*, before-62*, before-48*, after-48*, stack*, covered, … (+6) |
| speed-bump | Speed bump — template-slotted card that links as a whole | 5 | before-80*, quote*, cols-9*, covered*, head-left, before-48*, before-124*, after-124*, head-after-80*, head-wide* |
| standalone-media | Standalone media — template-slotted | 2 | before-24*, after-24*, covered*, revealed*, playable* |
| standalone-text | Standalone text — template-slotted text lockup on its own | 3 | cols-10*, title-2*, body-medium*, before-124*, after-24*, ends-with*, after-32*, quote-display*, before-80*, after-160*, center*, covered*, revealed* |
| standout-mosaic | Standout mosaic — reconstructive | 1 | — |
| stories-carousel | Stories carousel, two-up — reconstructive | 2 | one-card* |
| text-over-image | Text over image — template-slotted | 6 | revealed*, cols-10*, after-24*, covered*, after-48*, ctas*, cols-9*, after-32* |
| tile-table | Tile table — reconstructive | 1 | — |
| touts | Touts — reconstructive | 11 | four, three, before-24*, mobile-small*, head-after-32*, before-32*, after-80*, revealed*, head-after-24*, after-124*, covered*, after-32*, head-center, head-wide*, head-before-80*, after-62*, … (+3) |

In `blocks/` but used by no content document: cards, columns, feature-card, pricing-card, widget.

No contract in `design/components/`: bentos, calendly, card-grid, cards, carousel-touts, columns, feature-card, floating-video, hero-gradient, hero-transition-v4, hero-tube, pothole, pothole-v4, pricing-card, pricing-overview, standalone-media, standalone-text, standout-mosaic, stories-carousel, widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| landing | — | — |
| listing | — | — |
| program | — | — |
| unique | — | — |

## Where to look

| Question | Read |
|---|---|
| What is left to do, and what was verified | `stardust/rollout/report.md`, `stardust/rollout/dashboard/index.html` |
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Analytics, tags and consent | `stardust/martech-handoff.md` |
| Where an old URL went | `stardust/redirects.tsv` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:breakpoints` runs `node stardust/scripts/replica/breakpoint-lint.mjs`: keep that file, or remove the script from `package.json`.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
- `stardust/learnings.md` holds notes for the tool's maintainers (3 pending), not open items for this site.

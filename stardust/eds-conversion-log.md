# EDS conversion log — frame.io replica

## Decisions

- **Publish: yes (owner decision, recorded 2026-12-10).** Every delivered page, the redirects sheet and the chrome documents (nav, footer and any locale variants) go live on the aem.live origin — `deploy-batch.mjs` without `--no-publish`, or `POST https://admin.hlx.page/live/aemcoder/d4c5a3af/main/<path>`.
- **Martech: carried, every contract part disabled** (owner decision). `scripts/martech.js` ships; turning a part on stays with the owner (`stardust/martech-handoff.md`).
- **Fonts:** FrameGothic and NeueMachinaInktrap self-hosted as captured — licensing alert, register R-01 (deferred to owner).

## Sections and decode tiers

- **header** (C0) — template-slotted: the prototype's `.site-header` DOM as empty slot containers (announcement, logo, menu, tools, mobile bar, drawer), the `/nav` document's nodes MOVED in by role; mega panels reconstructive over the nested lists (column = sub-item label + link list); one DOM serves desktop row and mobile drawer (drawer `display: contents` at 900px+). Banner per page via `banner` metadata (`none` | `/fragments/banner-sales`).
- **footer** (C0) — template-slotted: primary (logo, groups) / secondary (legal, language, socials) / backdrop; groups reconstructive (label `<p>` + `<ul>` pairs); locale links re-pointed at the current path.

## C-deliver unit archetype-program — creative-cloud (program archetype), 2026-12-10

Blocks (the program encoder; siblings and index/whats-new/pricing reuse them):

- **hero** — template-slotted: images (1st = desktop 768px+, 2nd = mobile), h1, body, CTA paragraphs; variant `left`. A CTA linking an `.mp4` becomes the glass play trigger (link read + unwrapped, EW6; `div[role=button]`, never a `<button>` host, EW7) opening a video dialog — the source's videoModal. Section `Corners: bottom` is moved from the section onto `.hero-frame` (hero.css) so the glow below the hero is not masked.
- **logo-wall** — reconstructive: one row per logo image (SVG with width/height; x0.75 below 768px); two `aria-hidden` presentational copies (EW4) make the continuous marquee (restoreAtDelivery: ~175 px/s from the measured set width; reduced motion = static). Overlap-top first module clears the corner radius.
- **touts** — reconstructive, segmented on headings (icon paragraph `:checkmark:` / heading / body); `four` | `three` (auto by count), `head-center`. Section head = default content before the block, reabsorbed (EW8) as the standalone-text lockup.
- **side-by-sides** — reconstructive over rows (image | text; cell order = side). `bleed` (glass screenshot + touts; the authored touts set sits before the media, a stripped presentational copy after it for phones — the source's own per-breakpoint mirror, one visible at a time), `covered` (padding + negative margin under the covering section), `head-left`. Framed images carry `data-parallax-img` inside a `data-parallax-trigger` item (scripts/motion.js).
- **text-over-image** — template-slotted: 1–2 images (desktop/mobile) + eyebrow / h2 / body lockup.
- **faq** — reconstructive: question | answer rows; title = default-content heading before the block; the question text moves into a `span[role=button]` inside the authored h3 (source h3 > button) with the chevron.
- **speed-bump** — template-slotted card linking as a whole (EW6): background image (desktop parallax), wordmark image, heading, CTA paragraph (text link + canon arrow); head reabsorbed.
- **book-end** — template-slotted: heading / body / CTAs, poster image + `.mp4` link (`@ew-exempt` config) → autoplay muted loop video behind the footer while in view (restoreAtDelivery), footer glow. Ships `main:has(.book-end) { z-index: 1 }` (foundation request).

Shared decorative assets: `/img/shadow/*.png` (Shadow module slices, built by hero / side-by-sides / speed-bump as picture>img like the source), `/icons/checkmark.svg`. Videos rehosted on DA media: `/media/creative-cloud/premiere-integration.mp4` (Wistia 1080p rendition), `/media/creative-cloud/footer-arcs.mp4` (1280 rendition).

Section metadata used: Corners, Overlap, Motion, Padding (+ `Style: pad-bottom-half` for the second padding axis), Layer 10/11/12 (source z 12/13/14 mapped in order). Metadata block authored last (keeps the section order aligned with the schema).

Instrument notes: block-roundtrip side-by-sides[0] vs the prototype reported 3 MISSING HEADING before the mirrored touts copy (the prototype's hidden mobile copy is counted); with the copy it closes. qa-gate "units #5/#6" FAILs are its order-matching of multi-block sections (text-over-image + touts, faq) — every unit renders (3 touts, 7 faq rows). Units gate: off 0 / missing 0; the remaining hidden rows are Shadow right slices past the page edge clipped by the foundation's `main { overflow-x: clip }` (source: paint containment) — waived by name in gates/all-<w>/overrides.json, foundation request filed.

Gate (published origin, preview host): 1440 pixel 0.25 % (0.30 unaligned), Δh −1; 360 pixel 0.78 % (0.81), Δh +1; clip 0, MISSING 0 / HIDDEN 0. Chrome parity quiet at both widths; crop bands header 0.22 % / 0.27 %, footer 0.05 % / 1.47 % (1440 / 360).

## cluster-program-2 (program siblings: capture-to-campaign, capture-review-deliver, centralized-platform, photo-cloud-workflow, security, stamp-enterprise)

Encoder input: the hydrated captures `stardust/current/pages/<slug>.html` (the archetype's structure with this page's modules), converted by `stardust/.work/rollout/cluster-program-2/tools/encode.cjs` (source module → archetype block; section metadata from PageSection flags: hasOverlapTop/Bottom → Overlap, hasRoundedTop/Bottom → Corners, isRevealedSection / isCoveringSection → Motion, isSameLevelSection / isNextSectionSameLevel → Padding top-half / bottom-half (+ `Style: pad-bottom-half`), Layer 12 hero / 10 before the first `above` wrapper / 11 after). Variance probe: `stardust/.work/rollout/cluster-program-2/variance.json`.
- **pothole** (new, owned) — template-slotted: 1–2 images (desktop/mobile) + bodyXL lockup (optional graphic image, heading — a leading “ hangs, label paragraph = attribution with italic role, CTA paragraphs: bold = white, italic = glass, plain = ghost). Variant `dim`. Scroll-linked rise of the 114 % image (source --pothole-progress). Built general for pricing's quote pothole.
- **standalone-text** (new) — template-slotted lockup on its own (eyebrow / heading / body / CTAs; a heading opening with “ turns the trailing paragraphs into the attribution label). Variants `center`, `revealed`, `covered` (source ModuleWrapper paddings).
- **side-by-sides** (additive) — titled item: a heading followed by deeper headings = item title (optional eyebrow before it) over a single column of touts; plain-link paragraph = text link + canon arrow; touts mirrored per breakpoint (presentational copy after the media, EW4). Works with `bleed` (text-right bleed runs off the left edge). Items of one source module with mixed bleed are authored as two consecutive blocks.
- **speed-bump** (additive) — label paragraph after the heading (quote attribution), hanging “, variant `quote`; italic CTA keeps the glass button look; no CTA = no card link.
- **hero / book-end** (additive CSS) — plain CTA link = the source's ghost button.
- Tout icons rehosted as `/icons/tout-<svg title>.svg` (source inline SVGs).
- CTA deviations: Calendly popup buttons authored as links to their Calendly URL; the videoModal button as a link to the rehosted `/media/capture-to-campaign/watch-the-video.mp4` (Wistia rendition).
Instrument notes: block-roundtrip against the capture reports ROLE SWAP for every capture eyebrow span / bodyXL heading / `<button>` CTA (the classifier reads them as body) and MISSING HEADING where one source SideBySides module is authored as two blocks (bleed split) — no authored text lost (EW editable all, dead 0, duplicated 0).

## C-deliver unit archetype-landing — index (landing archetype, `/`), 2026-12-10

Encoder: `stardust/.work/rollout/archetype-landing/tools/gen-content.py` (texts lifted from the gated prototype). Section heads (eyebrow p, heading with an `<em>` bright half, plain-link CTA p) are default content right before a block and are reabsorbed by it (EW8); a plain CTA link becomes the ghost button with the animated arrow. Page metadata `Theme: accent-blue`.

- **hero-gradient** — template-slotted: h1, body, CTAs (**white**, _glass + arrow_), one image in a glass frame + optional `.mp4` link (autoplay muted loop in view, restoreAtDelivery); the section gets the landing gradient + static haze stand-in (HeroGradient WebGL canvas — logged residual). Variant `screen` (media under the lockup, HeroScreen pages).
- **hero-transition-v4** — template-slotted: one image + optional `.mp4` in glass, scale 1.3 → 1 on scroll (`--hero-progress`); head reabsorbed (`head-mid|wide|center`, default 7 cols). Section gradient keyed on `.hero-transition-v4-container`.
- **pothole-v4** — template-slotted: square image + optional `.mp4`, statement heading, body (an `<em>` paragraph = source label with em dash), CTAs. Variants `first` (media top), `last` (media bottom, covered room), `blue`, `wide`.
- **bentos** — reconstructive: one row per card, each built as a nested **feature-card** block (decorateBlock + loadBlock via dynamic import of scripts/aem.js; the isolated harness leaves cards as authored). Section gradient keyed on `.bentos-container`.
- **feature-card** — template-slotted: heading + body, 1–2 images (2 = background + glass foreground; 1 = background; 1 + option cell `framed` = framed foreground), card + foreground Shadow slices.
- **carousel-touts** — reconstructive: rows image | heading + body; desktop glass track + arrows + `div[role=button]` descriptions (EW7), phones a stripped presentational copy (EW4). No autoplay (source).
- **standout-mosaic** — reconstructive: first single-image row = phone device, each other row = a column of square cards; head reabsorbed as the centred title. GSAP parallax not reproduced (logged residual).
- **pricing-overview** — reconstructive: one row per plan built as a nested **pricing-card**; plans head reabsorbed (centred 6 cols). Section gradient keyed on `.pricing-overview-container`.
- **pricing-card** — template-slotted over cells: head (eyebrow p, plan name p/heading) | price (+ context lines) | summary | details (title p + list; a nested list under an item = its tooltip, info button named by it) | CTA (`#…` marker link → `div[role=button]` action, EW6) | option `highlight`.
- Shared-block variants (additive): touts `head-wide`, `covered`, split-title em, landing icon sizes (icons/tout-*.svg from cluster-program-2); side-by-sides `multi` (bg + fg glass screens with videos, lockup + touts mirrored per breakpoint, `--mm-progress` drift); book-end `compact` (two-line title, video in flow) and consecutive headings = one title; logo-wall `compact`.

Videos rehosted on DA media (`/media/index/*.mp4`, Wistia 1080p renditions for the hero and transition, the source mp4s for potholes and multi-image media); footer arcs reuse `/media/creative-cloud/footer-arcs.mp4`. Lint: clean. block-roundtrip --ew: 0 structural red (cards checked on a standalone test page).

## cluster-program-1 (program siblings: ai, drive, transfer, content-supply-chain, creative-management-platform)

Encoder: `stardust/.work/rollout/cluster-program-1/tools/encode.cjs` (cluster-program-2's encoder + the landing modules: HeroScreen → `hero-gradient screen`, HeroTransitionV4, Bentos → `bentos` with per-card `span-N`/`rows-N`/`framed`/`tout` option cell, PotholeV4, HeroTube, FloatingVideoPreview, StandaloneMedia, EndsWithModules head + SideBySideStack → `side-by-sides stack`, DistortedText → `standalone-text quote-display` (h1 → h2, one h1 per page)). Download buttons authored as links to their installer URLs; wistia mp4s found in the RSC payload next to their thumbnail. Variance probe: `stardust/.work/rollout/cluster-program-1/variance.json` (exit 2: every sibling composes modules the archetype lacks — each answered by an existing landing block or a variant below).
- **hero-tube** (new) — template-slotted: lockup row (h1, body, CTAs) + one row per tube (wide tube image, then its glass ball image); decorative tubes aria-hidden.
- **floating-video** (new) — template-slotted: poster image + optional .mp4 link (dialog) + ribbon paragraph/heading; floats bottom-right of the first viewport from 768px, in flow on phones.
- **standalone-media** (new) — template-slotted: one glass-framed image + optional .mp4; variants `playable` (play button → dialog), `covered`, `revealed`.
- **bentos / feature-card** (additive) — 12-column placement (`spans` class when any row carries `span-N`/`rows-N`); `tout` card (icon + text, no media); icon paragraph; comma-separated option words; logo graphic in the reabsorbed head.
- **hero-gradient** (additive) — eyebrow paragraph before the h1; `screen` lockup centred.
- **standalone-text** (additive CSS) — `quote-display` variant.
Instrument notes: block-roundtrip --ew reports ROLE SWAP for capture `<button>` CTAs and bodyXL headings and a map mismatch on csc's standalone-text (same classes as cluster-program-2) — EW dead 0, duplicated 0.
- Gate rounds (published, 3 per width): spacer variants from the source's per-module `--sp-h-b/a-lg` (+ rounded paddings) as `before-N`/`after-N`/`head-*` classes (encoder) — own blocks take the full ladder (24…192), shared blocks the cluster-program-2 set; HeroScreen spacing/covered room; book-end `plain`; feature-card `fit`/`tall`/`short`; bentos `span-N` items; text-over-image `covered`; side-by-sides `stack` (sticky-card room, phone swipe row) and `lockup`; standalone-text `ends-with`. Result: drive passes at 1440; the other rows are accepted residuals at the cap (rounds.mjs decide, stage all-pages).

## archetype-listing — /whats-new (listing archetype)
Encoder: `stardust/.work/rollout/archetype-listing/tools/encode.cjs` (migrated page → `content/whats-new.html`; 64 media rehosted to `media/whats-new/`, pothole + footer-arcs image/video reused from `media/index` / `media/creative-cloud`). Decode tiers: `hero listing` template-slotted (variant: eyebrow, mobile white glass CTA, ghost + arrow, scroll dim); `card-grid` NEW reconstructive (CardGridEditorial: 26 cards, first 6 shown, Show More / Show Less; head reabsorbed, `head-wide`, `revealed`); `pothole-v4 last` reused (wistia mp4 autoplay = captureState restore); `stories-carousel` NEW reconstructive (Carousel_twoUp: 12 slides, desktop + phone images, logo svg per slide, arrows / dots, slide activation); `book-end listing` template-slotted (variant: 16rem top, ghost + arrow, title br from 1240; footer-arcs mp4 autoplay = captureState restore). block-roundtrip --ew: 2 ROLE SWAP reds justified — the prototype's headings carry `aria-label` + inner span/br, which the proto-side classifier reads as body (card 21 title, book-end h3); both are headings on the source.

## cluster-listing — /customers, /resources (listing siblings of whats-new)
Encoder: `stardust/.work/rollout/cluster-listing/tools/encode.cjs` (hydrated capture → `content/<slug>.html`; 72 + 24 media rehosted to `media/customers/`, `media/resources/`; footer-arcs reused from `media/creative-cloud`). One SVG embedding raster data (Xfinity Creative logo) authored as its PNG redrawn at 157×24. Decode tiers: `hero-image-wall` reconstructive (new: h1 + body row, one row per wall image; tiles placed by the source's measured scroll-0 table, scroll drift not reproduced), `tile-table` reconstructive (new: heading row = group, rows = icon + label tiles; source tiles open a dialog whose content is not on the page — kept as inert buttons), `hero left organic` template-slotted (new variant: content-tall, eyebrow), `bentos stats revealed head-five` (feature-card `stat` option: logo, statistic, label), `side-by-sides title4` (eyebrow + title4 + text link, SVG logo over the media), `card-grid logos before-62` (SVG / second image = logo over the card image), `stories-carousel one-card` (one wide quote card, hanging open quote, name — role label), `logo-wall under-wall`, `book-end before-80 sm-before-80` / `book-end revealed`. Schedule a Meeting (Calendly popup) authored as its Calendly URL.
- Gate (published, preview host): customers 1440 7.34 % aligned Δh 26 / 360 6.59 % aligned Δh −4; resources 1440 5.56 % Δh −283 / 360 7.79 % aligned Δh −243; clip 0, missing 0 / hidden 0.

## Phase D — Site assembly (2026-12-10)

- `assemble.mjs` → `stardust/rollout/site/{sitemap.xml,robots.txt,manifest.json}`: 17 urls assembled; fragments 0 (chrome is the authored /nav + /footer).
- `assemble.mjs --verify-origin https://main--d4c5a3af--aemcoder.aem.live` exit 0: sitemap served 17 = assembled 17 (extra 0, missing 0).
- Redirects: extract/state recorded none; every in-scope source URL answers 200 on frame.io (no 3xx) and the delivered paths equal the source paths, so `stardust/redirects.tsv` is header-only (Source / Destination). Wired as `/redirects.json` (0 rows) on DA via `sync-sheets.mjs` — put 201, preview 200, live 200; log in `stardust/deploy/sheets/_sync.json`.
- Root: `https://frame.io/` answers 200 (no redirect) → delivered from the `index` document, no `/` row. `curl -sIL /` ends in 200 on both .aem.page and .aem.live.
- Chrome: `/nav` and `/footer` are live (200 on page + live) and both serve `<meta name="robots" content="noindex">`; no locale variants. Neither appears in the served sitemap.

# Journal — frame.io replica (hands-off)

## extract

- `extract --prep --dynamics --pages <17 planned urls>` via `crawl.mjs` (concurrency 3): 17/17 captured, 0 failed, provenance 17/17 live.
- Vision check: 17 real pages; 4 screenshots (capture-review-deliver, customers, index, stamp-enterprise) show scroll-triggered fade-in sections faint — text present in the records, not recaptured.
- Page types (6): landing (index), program ×7 (rep creative-cloud), product ×3 (rep ai), platform ×2 (rep creative-management-platform), listing ×3 (rep whats-new), unique (pricing). Grouping by the source's CSS-module hero/section components.
- Module candidates: 27 (from the Next.js CSS-module component names, ≥2 pages).
- Census 1440+360; cap-probe: contentMaxWidth 2000px (module cap), shell fluid, probe 2560.
- Fonts: FrameGothic (proprietary, main face), NeueMachinaInktrap (proprietary), Inter (OFL) — files captured under current/assets/fonts.
- Header contract: root `nav[class*=Navigation_mainNavigation]` (default root found nothing); 1440 3 hover menus, 390 drawer depth 3.
- Dynamics reach: 43 same-site data endpoints, 0 search forms, 0 hydrated.

## detect — dynamics on 6 archetype URLs (2026-12-10)

- dynamics-detect: 47 findings (tags/consent, Wistia video, modal triggers, locale alternates, sign-in links).

## triage — dynamics plan + martech (2026-12-10)

- spec-martech read the RENDERED DOM (tags are injected client-side; server HTML shows none): Launch launch-5dd5dd2177e6 (62 rules, 83 data elements), GTM-T2RZSWS, OneTrust 42bd8eaa-…; evidence in stardust/martech/.
- dynamics-plan --chrome --martech → 49 rows; curated to 13 in stardust/dynamic-features.md (tag hosts merged into one martech row), every row dispositioned; decided-out register empty.
- martech contract: consent.cmp and both routes disabled; martech-scaffold wrote scripts/martech.js (no CMP · 0 routes enabled).

## preserve-direction (2026-12-10)

- stardust/current/design/ promoted verbatim to design/ (+ root DESIGN.md/PRODUCT.md links); validator 0 errors.
- direction.md written (PRESERVE). Register: R-01 proprietary fonts self-hosted (deferred, licensing handover). No target breakpoints.

## recreate — creative-cloud (program) gated (2026-12-10)

- Shared canon authored: stardust/prototypes/shared.css + shared.js (fonts, tokens, rem root model, header w/ mega-menus + drawer, footer, book-end, hero, touts, side-by-sides, text-over-image, speed-bump, logo-wall, faq).
- 360 PASS (0.76 % aligned, Δh −1, clipped 0, content 0/0). 1440: 0.20 % aligned, Δh −1, content 0/0; round 3 failed only unit-geometry (units declared late) → fixed after cap, re-measured clean, recorded `rounds.mjs decide accept-residual`. cap-probe PASS. Motion: header hide/reveal, mega-menus, drawer, accordion, parallax reveals, marquee implemented.
- Residuals: marquee/book-end video rows masked (self-varying live); footer Wistia HLS video → poster in prototype (delivery item).
- Scope decision (budget): product (ai, drive, transfer) and platform (creative-management-platform, content-supply-chain) pages retyped to `program` — they are composed from the same Next.js section modules; their unique modules (HeroGradient/HeroScreen, Bentos, FeatureCard, HeroTube) render at sibling tier. Archetypes now 4: program ✓, landing (index), listing (whats-new), unique (pricing).

## recreate — index (landing) gated (2026-12-10)

- New page layer stardust/prototypes/index.css + index.js on the unchanged shared canon (shared.css/shared.js not edited): hero side-by-side, hero transition, pothole stats, bentos, multi-image side-by-sides, carousel with touts, standout mosaic, pricing overview; source-spec compare 0 section height deltas at both widths before round 1 (node offs = parallax/marquee/video state, justified).
- 1440: 3 rounds, aligned 4.21 % (Δh +1), clipped 0, units PASS, chrome quiet (crops 0.21 % / 1.80 %); iter3 failed only on 2 ROLE SWAP reds (live hydration flake — out-of-round re-run 0/0) → `rounds.mjs decide accept-residual`. cap-probe PASS at 2560.
- 360: 3 rounds, aligned 1.45 % (Δh −2), clipped 0, content 0/0, chrome quiet (crops 0.22 % / 0.67 %); iter3 failed only unit-geometry (bento glow slices 195 vs 188 px) → fixed after the cap, re-measured PASS, accept-residual recorded.
- Residuals: 1440 band 2000–2500 (live reference shows section 1 unrevealed under the timer hold), mosaic GSAP parallax seam (band 9000–9500), HeroGradient canvas → static haze; autoplay videos shown as posters (restoreAtDelivery).
- Motion: carousel, multi-image parallax, hero-transition scale, image load fade implemented; pixel re-run returned to the gated values.

## recreate — whats-new (listing) gated (2026-12-10)

- New page layer stardust/prototypes/whats-new.css + whats-new.js on the unchanged shared canon (shared.css/shared.js not edited): hero eyebrow + mobile primary button, editorial card grid with Show More/Show Less (6 visible + 20 hidden cards), pothole (index rules carried into the page layer), two-up customer-stories carousel (12 slides, arrows, dots); source-spec compare 0 section height deltas at both widths before round 1 (offsets 3 px / 1 px; node offs = covering-section parallax state, shadow slices, pothole video poster).
- 1440: 2 rounds, iter2 PASS — aligned 0.57 % (Δh −1), clipped 0, content 0 🔴 / 0 nothing-lost, units PASS (9), chrome quiet (crops 0.33 % / 0.01 %), overflow ok. cap-probe PASS at 2560.
- 360: 2 rounds — aligned 1.01 % (Δh 0), clipped 0, units PASS (8), chrome quiet (crops 0.36 % / 0.66 %); the only reds are 12 MISSING ICON on the live side (lazy slide images are 48×48 placeholders under the unscrolled content probe — slide-img-probe.txt) → `rounds.mjs decide accept-residual`.
- Residuals: pothole + footer arcs videos as posters (restoreAtDelivery), carousel WebGL glow canvas not recreated, self-varying live rows masked by the frozen reference.
- Motion: hero scroll dim, Show More/Less, carousel activation (role=button slides, dots, arrows) and image load fade implemented; card/slide hover dead on live; both iter2 rounds ran after the motion layer.

## recreate — pricing (unique) gated (2026-12-10)

- New page layer stardust/prototypes/pricing.css + pricing.js on the unchanged shared canon (shared.css/shared.js not edited; header with the "Talk to sales" announcement variant, footer, logo wall, FAQ, book end reused): pricing overview (plan toggle + 4 "full" plan cards), compare-plans table mirrored as the source builds it (4 mobile plan slides + plan switcher + desktop column categories, 345 rows), quote pothole, footer glow. source-spec compare 0 section height deltas at both widths before round 1 (offsets 0 px / 1 px; node offs = logo marquee, pothole parallax state). Units declared: pricing-plan-cards (4), pricing-faq-rows (13).
- 1440: 3 rounds, iter3 0.47 % (Δh 0), clipped 0, units PASS, chrome quiet (crops 0.20 % / 0.01 %); only fail = 4 ROLE SWAP reds (live hydration flake, out-of-round re-run 0 🔴 / 0 nothing-lost) → `rounds.mjs decide accept-residual`. cap-probe PASS at 2560 (fluid, 4 full-bleed modules).
- 360: 3 rounds, iter3 aligned 1.14 % but Δh −41 (iter3 fix dropped the source's kept isStuck +40 px header padding) → corrected after the cap, accept-residual recorded; content 0/0, clipped 0, units PASS, chrome crops 0.24 % / 0.00 %.
- Motion: sticky compare header (+nav-showing offset), mobile sticky plan CTA, plan switcher/slides, plan toggle, category + FAQ accordions (integer panel heights as on the source), pothole fade, background + pothole parallax implemented; hovers and Calendly widget dead/out of scope; iter3 ran after the motion layer.
- Prototype table (gate-all --stage prototype): 1440 4 PASS / 0 FAIL (creative-cloud 0.21 %, pricing 0.47 %, whats-new 0.57 %, index 4.21 %); 360 3 PASS / 1 FAIL (creative-cloud 0.76 %, whats-new 1.01 %, index 1.45 %, pricing 0.74 % Δh +1 failing on offsets alone: 12+ alternating 1 px steps in the stuck-header/plan-slide stretch — residual logged, static layout identical to the sub-pixel).

## source-fidelity-gate — all 4 archetypes gated (2026-12-10)

- Prototype table 1440: 4/4 PASS (creative-cloud 0.21 %, index 4.21 %, whats-new 0.57 %, pricing 0.47 %).
- 360: 3/4 PASS; pricing fails on stitched one-pixel row offsets alone (aligned 0.74 %, Δh +1), recorded accept-residual. index 1440 and whats-new 360 also accept-residual (live-side flapping buttons / lazy placeholders).
- Next: Phase 5 handoff — read reference/handoff-contract.md; migrate → deploy (foundation, then archetype units) → rollout C-deliver; publish decision = publish; martech scaffold off.

## plan — migrate plan: 4 archetypes rendered, 13 siblings queued (2026-12-10)

- Rendered the four gated archetypes (Path A) with `shared.css` as canon: index, pricing, whats-new, creative-cloud → `stardust/migrated/`.
- Modules recorded from `migration.json` candidate instances; content-fidelity declared from the phase-4 content-diff.
- Sibling render units queued in `stardust/migrate/progress.json` (listing 2, program-1 5, program-2 6); each renders only after its archetype unit is done in C-deliver (#126).
- "broken" link counts are hrefs to pages outside the 17-page plan; E2 repoints them to the source.

## A-inventory — rollout inventory of 17 pages (2026-12-10)

- `inventory.mjs`: 17 pages, 4 archetypes to deliver first, 13 siblings content-pending; site da aemcoder/d4c5a3af ref main, live host main--d4c5a3af--aemcoder.aem.live.

## B-block — block dedup plan (2026-12-10)

- 18 distinct module blocks over 27 instances; each converts once on its representative (creative-cloud first, then index, pricing, whats-new); siblings reuse.

## B2-dynamic — dynamic surface re-verified (2026-12-10)

- `dynamics-plan.mjs --target-origin <preview> --migrated --martech`: 47 findings, 12 already delivered by the capture, host-bound 0; the 13 curated rows of `stardust/dynamic-features.md` stand (martech carried, every part off).

## C-deliver — unit foundation done (2026-12-10)

- Foundation subagent: styles (lifted shared canon + generated tokens.css), FrameGothic/NeueMachinaInktrap self-hosted (R-01), header/footer blocks, /nav /footer /fragments/banner-sales published (noindex); lint clean; tokens check 0.
- Published chrome gate deferred to the first archetype (no page on the origin yet); local structural chrome parity 0 deltas at 1440 and 360. Foundation frozen (17 files).
- Open: footer `#talk-with-sales` / `#cookie-preferences` hooks unwired (modal + martech owners); locale links point at uncaptured `/de-de/…` (E2 repoints).

## C-deliver — unit archetype-program done (2026-12-10)

- creative-cloud live on preview + aem.live: gate 1440 0.25 % (Δh −1), 360 0.78 % (Δh +1), clip 0, missing 0; hidden repeated-unit rows waived (shadow slices clipped by the foundation's `overflow-x: clip`, same boxes as source) with accept-residual; 1440 took 5 rounds (2 spent on units.json selectors).
- Published chrome gate (deferred from foundation): chrome parity quiet at both widths; crop header 0.22/0.27 %, footer 0.05/1.47 %.
- Blocks: hero, logo-wall, touts, side-by-sides, text-over-image, faq, speed-bump, book-end. Two foundation requests queued (contain: paint on main; main z-index 1).

## C-deliver — unit archetype-landing done (2026-12-10)

- index live at `/` (preview + live, 200): gate 1440 5.84 % aligned (Δh +25), 360 2.7 % (Δh +22; hidden bento shadow units waived, accept-residual); clip 0, missing 0.
- New blocks: hero-gradient, hero-transition-v4, pothole-v4, bentos, feature-card, carousel-touts, standout-mosaic, pricing-overview, pricing-card; variants on touts, side-by-sides, book-end, logo-wall.
- Residuals: hero WebGL haze static stand-in; mosaic scroll parallax not reproduced. Two foundation requests queued.

## C-deliver — cluster-program-2 interrupted at session end (2026-12-10)

- Six program siblings rendered (migrate unit program-2 done) and live (deploy ledger 6/6 live); the published gate job at 1440 was stopped at the session end, so no gate rows yet. Unit stays `running`: resume with the gate rows, then gate-evidence.

## C-deliver — unit cluster-program-1 done (2026-12-10)

- migrate unit program-1 rendered 5 (ai, drive, transfer, content-supply-chain, creative-management-platform); all 5 live on preview + aem.live.
- Published gate: only drive 1440 passes (8.85 %); 9 rows closed accept-residual at the round cap (scroll-driven sequences approximated static, phone section heights on ai, cmp hero reverted after cap). Re-gate ai and creative-management-platform at C-final.
- New blocks hero-tube, floating-video, standalone-media; variants on bentos, feature-card, hero-gradient, standalone-text, side-by-sides, text-over-image, book-end, hero.

## C-deliver — unit cluster-program-2 done (2026-12-10)

- Six program-2 siblings gated on the preview host: 1440 0.81–6.59 %, 360 1.04–9.42 %, clip 0, missing 0; overrides recorded (shadow slices clipped by frozen `overflow-x: clip`, two parallax rows, one tout wrap).
- Per-module spacing variants on touts, side-by-sides, speed-bump, text-over-image, faq, book-end, logo-wall; one shared side-by-sides default change (eyebrow fit, link arrow box) to re-verify at gate-all; units.json families scoped per page.
- Foundation request appended: authored `<br>` only from 1240px up.

## C-deliver — unit archetype-listing done (2026-12-10)

- whats-new live (preview + aem.live): gate 1440 1.28 % (Δh −1), 360 2.3 % (Δh 0, shadow-slice units waived as for index/creative-cloud); clip 0, missing 0.
- New blocks card-grid, stories-carousel; variants hero listing, book-end listing; both autoplay videos restored muted loop. One foundation request (same as line 1).

## migrate:render — unit listing done (2026-12-10)

- customers and resources rendered (Path A′, from hydrated captures, canon shared.css); variance probe exit 2 on both (customers image-wall hero + card families; resources tile-table hub).
- Deploy needs new blocks hero-image-wall, tile-table; variants on card-grid, hero, stories-carousel. content-count is taken on the delivered page in cluster-listing.

## C-deliver — unit cluster-listing done (2026-12-10)

- customers, resources live (preview + aem.live, 200): 1440 7.34 % / 5.56 %, 360 6.59 % / 7.79 %; clip 0, missing 0.
- New blocks hero-image-wall, tile-table; variants on hero, feature-card, bentos, side-by-sides, card-grid, stories-carousel, logo-wall, book-end. Approximations: image-wall scroll drift static; resource tiles inert (dialog content not captured).

## C-deliver — unit archetype-unique done (2026-12-10)

- pricing live (preview + aem.live, 200): 1440 1.32 % (Δh 0), 360 1.65 % aligned (Δh 1); clip 0, missing 0; accept-residual at published stage (uncovered shadow, masked marquee/sticky rows).
- New blocks pricing-table, calendly; variants on pricing-overview, pricing-card, pothole, book-end, faq, logo-wall. Shared faq.js change (space before title break) to re-verify at gate-all.

## C-deliver — unit gate-all-1440 done (2026-12-10)

- Full published table 1440: 16/17 delivered (11 PASS + 5 documented overrides), content MISSING 0 on all pages. Two fix rounds: content restored on content-supply-chain / creative-management-platform, hero layering, hero-gradient / bentos / feature-card / side-by-sides variants; listing unit families scoped per page.
- Open: ai 13.6 % (pixel) past the round cap — heading/body sizes from y≈1905 plus scroll-driven sections; to settle at C-final. Re-gates need `--recapture-eds` (skip-existing reuses old EDS shots).

## C-deliver — unit gate-all-360 done (2026-12-10)

- Full published table 360 (EDS re-shot): 15/17 delivered (4 PASS + 11 documented overrides), content MISSING 0 / HIDDEN 0 on all pages, clip 0.
- Open for C-final: ai 14.51 % aligned (Δh 428, offsets 444 px) and creative-management-platform 12.08 % (Δh 254; step −246 px at y≈10327), both at the round cap with accept-residual recorded.

## C-deliver — unit gate-all-wide done (2026-12-10)

- Report at the sizing probeWidth 2560 (no round, not a delivery criterion): pixel-only 15/17 PASS, content n/a.
- Over the threshold: content-supply-chain 12.4 % Δh −2798 (its sticky scroll sequence is height-driven by the viewport), transfer 11.74 % Δh −61 — both already documented scroll-driven overrides.

## C-deliver — C-final started: ai and cmp settled (2026-12-10)

- ai fixed off instrument lines: standalone-text `title-2 body-medium` (source title2 48px + bodyMedium 18/26.1, p+p 24px), bentos head joins a same-level second heading (Firefly split title), section layers from the source z-order 16/17/15/13/14/15/13/11 → 10/12/11/10/11/12/11/10 (the photo section no longer paints over the search CTA), hero-transition-v4 head body p+p 24px. 1440: served document 10089 px vs live 10090; pixel 12.51 % vs the frozen stitch (scroll-driven states) → documented override. 360: 11.04 % aligned (from 14.51 %) → accepted residual.
- creative-management-platform 360: book-end `sm-before-212` (source BookEnd padding-top 212 px) → 10.66 % aligned, Δh 106 (from 254) → accepted residual.
- Tables refreshed (compare-only): 1440 17/17 delivered (11 PASS + 6 overrides), 360 17/17 (4 PASS + 13 overrides); coverage updated from both. index re-gated after the shared hero-transition-v4 change: 5.85 % PASS.
- aem.live serves a stale CORS variant of changed block JS for up to max-age 7200 (curl without Origin is fresh); the gate host aem.page is current.

## C-deliver — unit final done; C-deliver end (2026-12-10)

- Foundation queue applied once: main z-index 1 (book-end workaround removed), `body.accent-blue main` accent in styles.css (block copies removed), authored `<br>` hidden below 1240 (touts override removed). Skipped with reasons: contain: paint ×2 (main and footer are siblings in EDS), bentos section shadow (Corners mask), /transfer banner (content edit — `Banner: none`).
- Re-gated 16 pages after the change, none regressed past 1 point; 360 heights grew on ai/cmp/csc/stamp-enterprise but stay within tolerance (source may keep some `<br>` below 1240 — candidate follow-up).
- Tables 1440 17/17, 360 17/17 delivered; coverage updated; foundation re-frozen.

## D-site — site assembly (2026-12-10)

- Served sitemap 17 = assembled 17 (`assemble.mjs --verify-origin` exit 0); `/redirects.json` published with 0 rows (every source URL answers 200, delivered paths equal source paths); `/` 200 on aem.page and aem.live from the index document; /nav and /footer live with Robots noindex, no locale variants.

## D2-dynamic — parity on the live origin (2026-12-10)

- stardust/dynamics/parity.json: 13 rows, 21/21 checks pass (read the N/N line — dynamics-check exits 0 even on failures). Header menu / drawer verified by counts + header contract; language selector interim (English only); tag stack and OneTrust await the owner per martech-handoff.md. No query index needed (listings ship as authored content).

## E-full-site — verify on the live origin (2026-12-10)
- All 17 pages answer 200 on aem.live; headless render check PASS on /, /creative-cloud, /whats-new, /pricing, /customers, /ai.
- verify.mjs against the live base requested /pricing/, /creative-cloud/, /whats-new/ (folder-index migrated files) → 404; re-run with `--root` over a live snapshot (stardust/.work/rollout/live-snap).
- 9 pages fail only on links to out-of-scope source paths; E2 repoints them to frame.io.

## E2-link-audit — out-of-scope links repointed (2026-12-10)
- 48 targets (features, case studies, enterprise, legal, locale roots) outside the 17-page scope → https://frame.io<path>; decision recorded in direction.md.
- 9 pages + /nav + /footer redeployed and published; verify 17/17 verified on the live snapshot; every internal href answers 200.

## F-optimize — quality gate (2026-12-10)
- optimize.mjs over a live snapshot of all 17 pages: health 97/100, 0 P1, 0 P2, 2 P3; 18 source-parity findings (source has no JSON-LD). Gate PASS.
- P3 seo/title-length on pricing: metadata Title cell absorbed SVG <title> text at conversion → fixed in G.

## G-aem — fixes closed (2026-12-10)
- pricing: metadata Title had absorbed SVG <title> text; restored to the captured "Frame.io | Pricing" (not autofix's H1 draft), redeployed live.
- duplicate-description P3 accepted: the descriptions are the source's verbatim. verify 17/17, health 99/100.

## H-report — delivery report (2026-12-10)
- stardust/rollout/report.md (summary + Owner actions), stardust/learnings.md (3 pending: folder-index URL quirk, SVG title in metadata, out-of-scope links), site index + guide (stardust/README.md, AGENTS.md/README.md markers).
- Coverage block rows recorded verified (18/18).

## header parity — published (2026-12-10)

- Rounds (published stage): 1 = 22 errors / 11 warnings (pre-fix); 2 = 3 errors / 3 warnings (commit 4372d19);
  3 = PASS, 0 errors / 3 warnings (commit 5bd0b47). No decisions or classes needed.
- Fixed: menus open on click/Enter (not hover), second click and outside click close; panel titles and
  column eyebrows are headings (h2/h3); panel height 605 and 360px link columns; dotted focus ring;
  header stays whole and in view on scroll-down (announcement bar drops only on scroll-up); phone drawer
  is 390x796 with pills at the foot, chevron-right sub-panels (back heading, Escape closes the sub-panel,
  color/radius/dim transitions), first level runs to the fold.
- Warnings left: drawer toggle-line height motion; logo link `title` ("Frame.io Logo") on the build only.
- aem.live kept serving the pre-fix header.js/css from CDN cache > 5 min after both pushes (origin fresh
  with a query string; aem.page fresh), so rounds 2-3 and the regression gate ran on the aem.page host.
- Regression gate (index, pricing; aem.page): 1440 index 5.82% / pricing 1.32% PASS; 360 index 2.79% /
  pricing 1.65% PASS on pixel (index 360 stays a documented units override, bento shadow slices).
  Closed header 0 px different vs the previous code at 1440/900/390/360. Foundation re-frozen (17 files).

## I-dashboard — dashboard, library, header parity (2026-12-10)
- Redirects sheet: 16 trailing-slash rows `/<page>/` → `/<page>` (source answers 308 the same way), synced live.
- Coverage: 3 archetype rows (creative-cloud, pricing, whats-new) carried `migratedHtml: <slug>/index.html`, which made verify/optimize/done-check probe `/<slug>/`; aligned to the siblings (`migratedHtml: null`, original kept as `migratedTree`) — delivered path is `/<slug>` (deployedUrl). See learnings.
- Block library published to DA (da-library.mjs, published.json written).
- Header parity: subagent fixed click/Enter menus, panel headings, 605px panels, no hide on scroll-down, 390 drawer + sub-panels; chrome-compare round 3 PASS (0 errors, 3 warnings) on aem.page; regression gate index/pricing unchanged; foundation re-frozen.
- aem.live CDN serves the old header.js/css (max-age 7200, admin code+cache POST 200 did not refresh it); re-record chrome-explore on aem.live once fresh, then chrome-compare (uncounted pass after pass) and done-check.

## handoff — complete (2026-12-10)
- Runner done-check: complete, no gaps. Replica handoff end written.
- Follow-up (self-healing): aem.live edge cache serves the previous header.js/css until ~21:10Z; local done-check wants a chrome-explore re-record on aem.live after that (`--root "header nav.main-nav" --max-requests 0`), then chrome-compare.

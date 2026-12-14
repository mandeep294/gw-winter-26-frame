# Dynamics parity check — https://main--d4c5a3af--aemcoder.aem.live — 2026-12-10T18:47:59.978Z

Replayed 21 checks over 14 features · pass 21 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| image CDN cdn.sanity.io | A | done | dom-count | PASS | 112 × main img (min 100) |  |
| image CDN cdn.sanity.io | A | done | dom-count | PASS | 53 × main img[src*="media_"] (min 50) |  |
| client-rendered slot FloatingVideoPreview_modalPlaceholder | CR | done | click-dialog | PASS | dialog 1296px · heading "" · 0 fields · Escape closes: true |  |
| locale alternates (help.frame.io links, footer language selector) | I18N | interim | dom-count | PASS | 1 × footer .lang-trigger[aria-controls="lang-panel"] (min 1) |  |
| locale alternates (help.frame.io links, footer language selector) | I18N | interim | dom-count | PASS | 1 × footer [aria-current="page"] (min 1) |  |
| listing candidate Carousel_slidesContainer (12 cards) | L | done | dom-count | PASS | 12 × .stories-carousel .stories-carousel-slide (min 12) |  |
| modal trigger aria-haspopup (chrome only): language selector | M | done | dom-count | PASS | 1 × footer button.lang-trigger[aria-haspopup="true"] (min 1) |  |
| modal trigger FloatingVideoPreview overlay | M | done | click-dialog | PASS | dialog 1296px · heading "" · 0 fields · Escape closes: true |  |
| modal trigger FloatingVideoPreview overlay | M | done | video-plays | PASS | iframe/video: false · video playing (Δt 0.81s) |  |
| Calendly scheduling (contact-sales CTA) | T | done | dom-count | PASS | 4 × main a[href^="https://calendly.com/d/"] (min 3) |  |
| Calendly scheduling (contact-sales CTA) | T | done | dom-count | PASS | 2 × main a[href^="https://calendly.com/d/"] (min 1) |  |
| OneTrust text-resize iframe (runtime-injected by the CMP) | V | scaffolded-awaiting-owner | consent-gate | PASS | no request to 1 gated host pattern(s) before consent |  |
| video: hosted player (Wistia deliveries) | V | done | video-plays | PASS | iframe/video: false · video playing (Δt 0.81s) · playback requests 1 (ok) | embed-ssl.wistia.com:206×1 |
| sign-in / account links | X | done | dom-count | PASS | 6 × a[href*="accounts.frame.io"] (min 6) |  |
| sign-in / account links | X | done | dom-count | PASS | 10 × a[href*="accounts.frame.io"] (min 10) |  |
| header drawer: Toggle mobile navigation | M | done | dom-count | PASS | 1 × header button.nav-toggle[aria-expanded] (min 1) |  |
| header drawer: Toggle mobile navigation | M | done | no-page-errors | PASS | none on 17 page(s) |  |
| header menu: Features, Enterprise, Resources | M | done | dom-count | PASS | 3 × header button.main-nav-item[aria-expanded] (min 3) |  |
| header menu: Features, Enterprise, Resources | M | done | dom-count | PASS | 21 × header .mega a (min 10) |  |
| tag stack: Adobe Launch + GTM-T2RZSWS + OneTrust CMP | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 3 gated host pattern(s) before consent |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (3 gated · 0 cross-site host(s) blocked) |  |

## Features without checks

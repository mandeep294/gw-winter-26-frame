# Dynamic features — frame.io

## Listings contract

none — no index-backed listing blocks in the 17-page scope; the What's New / Customers carousels and card grids ship as authored rows.

## Features

| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-cdn-sanity-io | unknown third-party host cdn.sanity.io | A | 2 | static-snapshot | content | self | planned | media-as-content | image CDN: images re-hosted through the content media bus at import | cdn.sanity.io |
| 2 | cr-client-rendered-slot-floatingvideopreview-modalplaceholde | client-rendered slot FloatingVideoPreview_modalPlaceholder__VsjHQ | CR | 1 | static-snapshot | content | self | planned | settled-dom-snapshot | inspect the consumer | @media screen and (max-aspect-ratio: 1.7777777777777777) { . |
| 3 | i18n-locale-alternates | locale alternates (help.frame.io links, footer language selector) | I18N | 1 | rebuild-native | runtime | needs-business-decision | interim | locale-tree | Locale scope: interim ships the English pages only with the footer language selector links kept as on the source (owner decides localized trees) | https://help.frame.io/en/articles/17719235-upload-links, https://help.frame.io/en/ |
| 4 | l-listing-candidate-carousel-slidescontainer-6pwo8-12-cards | listing candidate Carousel_slidesContainer__6pWO8 (12 cards) | L | 1 | static-snapshot | block | self | planned | listing-index-backed | carousel cards ship as authored rows (document-first); linked stories are outside this run's page scope — revisit at rollout |  |
| 5 | m-modal-trigger-aria-haspopup-chrome-only-div-content-button | modal trigger aria-haspopup (chrome only) → div:content/button:content | M | 6 | rebuild-native | runtime | self | planned | chrome-interaction | none (the header contract is the spec) | English (US), Filter Icon |
| 6 | m-modal-trigger-floatingvideopreview-overlay-lxgkt-target-ou | modal trigger FloatingVideoPreview_overlay__lXGKt → target outside DOM at capture | M | 1 | rebuild-native | runtime | self | planned | modal-loader | none |  |
| 7 | t-unknown-third-party-host-assets-calendly-com | unknown third-party host assets.calendly.com | T | 6 | embed-passthrough | embed | self | planned | consent-gated-tags | Calendly scheduling widget kept as the source loads it (contact-sales CTA) | assets.calendly.com |
| 8 | v-iframe-without-src-runtime-injected-embed | iframe without src (runtime-injected embed) | V | 6 | embed-passthrough | embed | self | planned | embed-passthrough | OneTrust text-resize iframe — injected by the CMP; arrives with the consent route when the owner enables it | onetrust-text-resize |
| 9 | v-video-hosted-player | video: hosted player | V | 5 | embed-passthrough | content | self | planned | media-as-url | none (player ids are public) | fast.wistia.com, embed-cloudfront.wistia.com, embed-ssl.wistia.com |
| 10 | x-sign-in-account-links | sign-in / account links | X | 6 | embed-passthrough | content | self | planned | link-preserved | Sign In / Start Free Trial stay links to the Frame.io app and accounts hosts (no session on the marketing site) | https://accounts.frame.io/welcome/?signup_as_v4_account=true, https://support.frame.io/en/articles/16863-account-settings, https://accounts.frame.io/promotions/V8PM7DHP?signup_as_v4_account=true |
| 11 | chrome-drawer | header drawer: Toggle mobile navigation (chrome only) | M | 1 | rebuild-native | runtime | self | planned | chrome-interaction | none (the header contract is the spec) | 390 click/key |
| 12 | chrome-menu | header menu: Features, Enterprise, Resources (chrome only) | M | 1 | rebuild-native | runtime | self | planned | chrome-interaction | none (the header contract is the spec) | 1440 click/key |
| 13 | martech-tag-stack | tag stack: Adobe Launch (62 rules, 83 data elements) + Google Tag Manager GTM-T2RZSWS + OneTrust CMP 42bd8eaa-… and the hosts they load (32 detector rows merged) | T | 6/6 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | Owner asked to keep analytics, tags and consent: carried in stardust/martech-contract.json with every part disabled; owner enables per stardust/martech-handoff.md | a-unknown-third-party-host-geo2-adobe-com, a-unknown-third-party-host-cdn-segment-com, a-unknown-third-party-host-www-google-com, a-unknown-third-party-host-api-segment-io, a-cms-app-settings-object-digitaldata, a-cms-app-settings-object-datalayer, a-unknown-third-party-host-sstats-adobe-com, a-unkn |

## Decision batch

One message to the owner (hands-off: each recorded as a named assumption; the interim path ships):

1. **Tags, analytics and consent** — enable `consent.cmp` (OneTrust 42bd8eaa-3d2a-4607-bd4d-1746a6d7dc0c) and the Adobe Launch / GTM routes in `stardust/martech-contract.json`; rewrite Launch rules that read old paths/selectors (`stardust/martech-handoff.md`). Assumption: everything off until then.
2. **Locale scope** — localized trees are not in this run; the language selector keeps the source links. Assumption: English only.

## Register (decided-out)

| feature | reason | production statement |
|---|---|---|
| — | none | — |

<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-10T10:58:40.026Z · input stardust/current/_dynamics.json (6 pages, 47 findings) · target probe https://main--d4c5a3af--aemcoder.aem.page · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-geo2-adobe-com | A | unknown third-party host geo2.adobe.com | 6/6 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-unknown-third-party-host-cdn-segment-com | A | unknown third-party host cdn.segment.com | 6/6 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-unknown-third-party-host-www-google-com | A | unknown third-party host www.google.com | 6/6 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-unknown-third-party-host-api-segment-io | A | unknown third-party host api.segment.io | 6/6 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 5 | a-cms-app-settings-object-digitaldata | A | CMS / app settings object digitalData | 6/6 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 6 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 6/6 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 7 | a-unknown-third-party-host-sstats-adobe-com | A | unknown third-party host sstats.adobe.com | 5/6 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 8 | a-unknown-third-party-host-cdn-sanity-io | A | unknown third-party host cdn.sanity.io | 2/6 | static-snapshot | — | needs-human-capture | delivered-by-capture | inspect | inspect the XHR, add a vendor row | output already carries "cdn.sanity.io" |
| 9 | a-unknown-third-party-host-d9-flashtalking-com | A | unknown third-party host d9.flashtalking.com | 1/6 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 10 | a-unknown-third-party-host-px-ads-linkedin-com | A | unknown third-party host px.ads.linkedin.com | 1/6 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 11 | cr-client-rendered-slot-floatingvideopreview-modalplaceholde | CR | client-rendered slot FloatingVideoPreview_modalPlaceholder__VsjHQ | 1/6 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 12 | i18n-locale-variants-en-us-ru-ru-pt-br-it-it-ko-kr-es-es-de- | I18N | locale variants en-us,ru-ru,pt-br,it-it,ko-kr,es-es,de-de,fr-fr,ja-jp,zh-cn,x-default | 1/6 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://help.frame.io/en/articles/177192" |
| 13 | i18n-locale-variants-ko-kr-pt-br-it-it-de-de-fr-fr-zh-cn-es- | I18N | locale variants ko-kr,pt-br,it-it,de-de,fr-fr,zh-cn,es-es,en-us,ja-jp,ru-ru,x-default | 1/6 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://help.frame.io/en/articles/177192" |
| 14 | i18n-locale-variants-en-us-x-default | I18N | locale variants en-us,x-default | 1/6 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://help.frame.io/en/articles/177192" |
| 15 | i18n-locale-variants-de-de-es-es-pt-br-ru-ru-fr-fr-it-it-en- | I18N | locale variants de-de,es-es,pt-br,ru-ru,fr-fr,it-it,en-us,ko-kr,zh-cn,x-default | 1/6 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://help.frame.io/en/" |
| 16 | i18n-locale-variants-de-de-es-es-ru-ru-zh-cn-fr-fr-it-it-en- | I18N | locale variants de-de,es-es,ru-ru,zh-cn,fr-fr,it-it,en-us,pt-br,ko-kr,x-default | 1/6 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://help.frame.io/en/" |
| 17 | i18n-locale-variants-ko-kr-zh-cn-ru-ru-es-es-it-it-fr-fr-pt- | I18N | locale variants ko-kr,zh-cn,ru-ru,es-es,it-it,fr-fr,pt-br,en-us,ja-jp,de-de,x-default | 1/6 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://help.frame.io/en/" |
| 18 | l-listing-candidate-carousel-slidescontainer-6pwo8-12-cards | L | listing candidate Carousel_slidesContainer__6pWO8 (12 cards) | 1/6 | index-backed | block | needs-business-decision | pending | listing-index-backed | index-driven or editorially curated? |  |
| 19 | m-modal-trigger-aria-haspopup-chrome-only-div-content-button | M | modal trigger aria-haspopup (chrome only) → div:content/button:content | 6/6 (reach 40/17) | rebuild-native | runtime | self | delivered-by-capture | chrome-interaction | none (the header contract is the spec) | output already carries "English (US)" |
| 20 | m-modal-trigger-floatingvideopreview-overlay-lxgkt-target-ou | M | modal trigger FloatingVideoPreview_overlay__lXGKt → target outside DOM at capture | 1/6 | rebuild-native | runtime | self | pending | modal-loader | none |  |
| 21 | t-unknown-third-party-host-assets-calendly-com | T | unknown third-party host assets.calendly.com | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 22 | t-unknown-third-party-host-www-adobe-com | T | unknown third-party host www.adobe.com | 6/6 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.adobe.com" |
| 23 | t-consent-onetrust | T | consent: OneTrust | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | CMP domain script reuse on the new host |  |
| 24 | t-tag-manager-adobe-launch | T | tag manager: Adobe Launch | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 25 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 26 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 27 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 28 | t-unknown-third-party-host-cdn-sanity-io | T | unknown third-party host cdn.sanity.io | 4/6 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "cdn.sanity.io" |
| 29 | t-unknown-third-party-host-sstats-adobe-com | T | unknown third-party host sstats.adobe.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 30 | t-unknown-third-party-host-api-demandbase-com | T | unknown third-party host api.demandbase.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 31 | t-unknown-third-party-host-s-pinimg-com | T | unknown third-party host s.pinimg.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 32 | t-unknown-third-party-host-pt-ispot-tv | T | unknown third-party host pt.ispot.tv | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 33 | t-unknown-third-party-host-www-facebook-com | T | unknown third-party host www.facebook.com | 1/6 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.facebook.com" |
| 34 | t-unknown-third-party-host-www-everestjs-net | T | unknown third-party host www.everestjs.net | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 35 | t-unknown-third-party-host-servedby-flashtalking-com | T | unknown third-party host servedby.flashtalking.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 36 | t-unknown-third-party-host-sc-static-net | T | unknown third-party host sc-static.net | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 37 | t-unknown-third-party-host-tr-snapchat-com | T | unknown third-party host tr.snapchat.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 38 | t-analytics-adobe-analytics-experience-cloud-id | T | analytics: Adobe Analytics / Experience Cloud ID | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 39 | t-unknown-third-party-host-analytics-ipv6-tiktokw-us | T | unknown third-party host analytics-ipv6.tiktokw.us | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 40 | t-unknown-third-party-host-pixel-tapad-com | T | unknown third-party host pixel.tapad.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 41 | t-unknown-third-party-host-www-linkedin-com | T | unknown third-party host www.linkedin.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 42 | t-unknown-third-party-host-tr6-snapchat-com | T | unknown third-party host tr6.snapchat.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 43 | t-unknown-third-party-host-px4-ads-linkedin-com | T | unknown third-party host px4.ads.linkedin.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 44 | t-unknown-third-party-host-adservice-google-com | T | unknown third-party host adservice.google.com | 1/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 45 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 6/6 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 46 | v-video-hosted-player | V | video: hosted player | 5/6 | embed-passthrough | content | self | pending | media-as-url | none (player ids are public) |  |
| 47 | x-sign-in-account-links | X | sign-in / account links | 6/6 | decided-out | — | needs-backend | delivered-by-capture | decided-out | auth / commerce on the new host? | output already carries "https://accounts.frame.io/welcome/?signu" |

## Triage

- **Ships autonomously (reproducibility `self`):** 5 row(s) — read-settings, settled-dom-snapshot, modal-loader, media-as-url.
- **One owner decision batch:** 30 row(s) — inspect the XHR, add a vendor row · index-driven or editorially curated? · which tags run on the new host; property ids · CMP domain script reuse on the new host · resolve the runtime src from a rendered capture.
- **Already delivered by the capture pipeline:** 12 row(s) — no work.
- **Host-bound on the target:** 0 of 0 probed API paths — the off-origin data work.
- **Martech:** OneTrust · 0/2 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **tags** — 24
- **detect** — 10
- **locale wave** — 6
- **interactive** — 2
- **capture** — 1
- **listings** — 1
- **embeds** — 1
- **media** — 1
- **register** — 1

# Dynamic features plan — frame.io

| phase | deliverable | authoring contract | verification | owner decision | effort |
|---|---|---|---|---|---|
| 1 chrome | header hover mega-menus (3) and mobile drawer (depth 3), rebuilt natively in the header block | nav document (EW) | chrome-compare vs stardust/chrome/header-contract.json at 1440/390 | — | M |
| 2 modals & media | FloatingVideoPreview modal loader; Wistia players kept as player URLs; Calendly widget passthrough | `#modal` link markers; video URL rows | dynamics-check on published origin 1440/360 | — | S |
| 3 martech | scripts/martech.js scaffold shipped with every part disabled | stardust/martech-contract.json | dynamics-check `martech` feature: `/` requests no tag host | enable CMP + routes (martech-handoff.md) | S |
| 4 locale | language selector links as source | footer document | link audit | locale scope | — |

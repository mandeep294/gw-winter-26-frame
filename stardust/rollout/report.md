# Rollout report — frame.io → AEM Edge Delivery (replica)

```
rollout — https://frame.io/ → aem-eds (aemcoder/d4c5a3af, main)
Pages       17 total · 17 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale
Templates   4 (landing 1/1 · program 12/12 · listing 3/3 · unique 1/1)
Blocks      18 planned · 18 verified · 0 pending (38 block directories incl. header, footer, fragment)
Quality     health 100/100 · open P1 0 / P2 0 / P3 0 (2 P3 accepted: source-verbatim meta descriptions; 18 source-parity notes)
Pixel table prototypes 4/4 PASS @1440, 3/4 PASS + 1 accepted residual @360
            deployed 1440: 11/17 PASS + 6 documented overrides (pixel-only 14/17)
            deployed  360:  4/17 PASS + 13 documented overrides (pixel-only 13/17)
            — gates/{prototypes,all}-{1440,360}/summary.md
Design      drift advisory only
To deliver  none
Content     0 pages awaiting content track
```

- Live origin: https://main--d4c5a3af--aemcoder.aem.live/ — all 17 pages published, sitemap served 17 = assembled 17.
- Dynamic parity: 21/21 checks pass on aem.live over 14 features (`stardust/qa/dynamics-report.md`).
- Links: 48 internal targets outside the 17-page scope point to https://frame.io (decision in `stardust/direction.md`).
- Overrides and accepted residuals (rounds at the cap) are recorded per page in `stardust/replica/progress.json` and the gate tables.

## Owner actions

- Turn on analytics, tags and consent when ready: every part of `stardust/martech-contract.json` ships disabled; `stardust/martech-handoff.md` lists the steps (`scripts/martech.js`).
- Review the pages delivered with documented pixel overrides (mostly 360 px scroll-driven and spacing residuals) in `stardust/replica/gates/all-360/summary.md`.
- Decide whether the 48 out-of-scope pages linked to frame.io (features, case studies, enterprise, legal, locale roots) should be migrated in a later pass.
- Self-hosted FrameGothic / NeueMachinaInktrap fonts: confirm web-licence coverage for the new origin (register entry R-01).

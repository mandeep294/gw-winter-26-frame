# Prototype gate — every crafted prototype, 360px

2026-12-10T10:03:37.778Z · **3 PASS / 1 FAIL / 0 error of 4**

Verdict: pixel criterion (aligned % ≤ 10 AND total offset ≤ the bound; alignment not used: unaligned % ≤ 10) AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance)

Calibration — pixel-only verdict (criteria 1+2): **3 PASS**; full verdict (1–4): **3 PASS**. Failing by criterion: pixel 1 (1 on offsets alone), height 0, clip 0, content 0; fonts dead on the source — reported, not failing: 4 (FrameGothic Fallback [origin]); content n/a (origin not probed) 0; pixel criterion met only thanks to alignment (unaligned % over the threshold): 0.
| page | template | tier | origin | browser | pixel % aligned (unaligned) [text] | offsets | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/creative-cloud-proposed.html` | - | - | stitch-live | chrome | 0.76 (0.79) | 3 step(s), 3px (bound 8) | 1 | 0 | n/a | off 0 hidden 0 missing 0 (3 families checked) | PASS (masked 252 rows: self-varying rows of the frozen reference (noise floor 0.13%)) | (reported) font-dead-on-source:FrameGothic Fallback |
| `/whats-new-proposed.html` | - | - | stitch-live | chrome | 1.01 (1.05) | 2 step(s), 2px (bound 8) | 0 | 0 | n/a | off 0 hidden 0 missing 0 (2 families checked) | PASS (masked 528 rows: self-varying rows of the frozen reference (noise floor 0.64%)) | (reported) font-dead-on-source:FrameGothic Fallback |
| `/index-proposed.html` | - | - | stitch-live | chrome | 1.45 (3.15) | 6 step(s), 6px (bound 8) | -2 | 0 | n/a | off 0 hidden 0 missing 0 (3 families checked) | PASS (masked 848 rows: self-varying rows of the frozen reference (noise floor 0.24%)) | (reported) font-dead-on-source:FrameGothic Fallback |
| `/pricing-proposed.html` | - | - | stitch-live | chrome | 0.74 (1.04) | 12+ step(s), 19px (bound 8) | 1 | 0 | n/a | off 0 hidden 0 missing 0 (2 families checked) | FAIL (masked 292 rows: self-varying rows of the frozen reference (noise floor 0.12%)) | offsets: 19 step(s), 19px total — +1px at y=3777, −1px at y=4132, +1px at y=4243, −1px at y=4455, +1px at y=4566, −1px at y=4674, … 13 more (bound 8px); (reported) font-dead-on-source:FrameGothic Fallback |

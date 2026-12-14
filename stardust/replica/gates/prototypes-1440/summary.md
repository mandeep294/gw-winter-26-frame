# Prototype gate — every crafted prototype, 1440px

2026-12-10T10:01:24.106Z · **4 PASS / 0 FAIL / 0 error of 4**

Verdict: pixel criterion (aligned % ≤ 10 AND total offset ≤ the bound; alignment not used: unaligned % ≤ 10) AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance)

Calibration — pixel-only verdict (criteria 1+2): **4 PASS**; full verdict (1–4): **4 PASS**. Failing by criterion: pixel 0, height 0, clip 0, content 0; fonts dead on the source — reported, not failing: 4 (FrameGothic Fallback [origin]); content n/a (origin not probed) 0; pixel criterion met only thanks to alignment (unaligned % over the threshold): 0.
| page | template | tier | origin | browser | pixel % aligned (unaligned) [text] | offsets | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/creative-cloud-proposed.html` | - | - | stitch-live | chrome | 0.21 (0.3) | 3 step(s), 3px (bound 8) | -1 | 0 | n/a | off 0 hidden 0 missing 0 (3 families checked) | PASS (masked 312 rows: self-varying rows of the frozen reference (noise floor 0.47%)) | (reported) font-dead-on-source:FrameGothic Fallback |
| `/pricing-proposed.html` | - | - | stitch-live | chrome | 0.47 | - | 0 | 0 | n/a | off 0 hidden 0 missing 0 (2 families checked) | PASS (masked 96 rows: self-varying rows of the frozen reference (noise floor 0.11%)) | (reported) font-dead-on-source:FrameGothic Fallback |
| `/whats-new-proposed.html` | - | - | stitch-live | chrome | 0.57 (0.68) | 1 step(s), 1px (bound 8) | -1 | 0 | n/a | off 0 hidden 0 missing 0 (2 families checked) | PASS (masked 548 rows: self-varying rows of the frozen reference (noise floor 0.46%)) | (reported) font-dead-on-source:FrameGothic Fallback |
| `/index-proposed.html` | - | - | stitch-live | chrome | 4.21 (4.22) | 1 step(s), 1px (bound 8) | 1 | 0 | n/a | off 0 hidden 0 missing 0 (3 families checked) | PASS (masked 4528 rows: self-varying rows of the frozen reference (noise floor 6.97%)) | (reported) font-dead-on-source:FrameGothic Fallback |

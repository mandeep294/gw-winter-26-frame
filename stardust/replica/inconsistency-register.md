# Inconsistency register — frame.io replica

Everything not listed here is frozen; any design delta found by the gate is a
defect, not an improvement.

## R-01 — Proprietary brand faces self-hosted as captured

- **Evidence:** `@font-face` FrameGothic (`/_next/static/media/047e9a130b09a20c-s.p.woff2`, weights 400–600) and NeueMachinaInktrap (`/_next/static/media/19874d4df76220a9-s.p.woff`) in the source stylesheets (stardust/current/assets/css/); files captured in stardust/current/assets/fonts/.
- **Finding:** both faces are proprietary; the new host serves them from the project instead of the source's Next.js media path. The license for web self-hosting on the new origin must be confirmed by the owner.
- **Minimal change:** none to the design — same files, same metrics-adjusted fallbacks; deploy raises its licensing alert.
- **Status:** deferred
- **Where:** all page types (all text)
- **Delivered (C0):** `fonts/framegothic.woff2` and `fonts/neuemachinainktrap.woff` (byte-identical to the captures), declared in `styles/fonts.css` with `font-display: swap`; metric-matched fallbacks in `styles/styles.css`. Licensing alert stands until the owner confirms.

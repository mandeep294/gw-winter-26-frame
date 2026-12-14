# Learnings — frame.io replica

### verify/optimize request folder-index pages with a trailing slash
- failure class: path-safety (served-URL mismatch in the rollout instruments)
- evidence: 2026-12-10, `verify.mjs --all` against https://main--d4c5a3af--aemcoder.aem.live reported HTTP 404 for /pricing, /creative-cloud, /whats-new while each answered 200; their migrated files are `stardust/migrated/<slug>/index.html`, so `publicUrl()` (rollout/scripts/lib.mjs) served `/<slug>/`, but the delivered DA documents are `content/<slug>.html` at `/<slug>`. `optimize.mjs` silently inspected 14 of 17 pages for the same reason. Worked around with `--root` over a live snapshot.
- proposed change: `skills/rollout/scripts/lib.mjs` `publicUrl` — derive folder-index from the delivered content file (`content/<path>.html` vs `content/<path>/index.html`), not from `source.migratedHtml`; `optimize.mjs` should report pages it could not fetch instead of shrinking the inspected count.
- status: pending

### Metadata Title cell absorbed inline SVG <title> text
- failure class: silent-render (head metadata corrupted, every pixel gate green)
- evidence: 2026-12-10, `content/pricing.html` metadata Title was 450 chars ("Frame.io | PricingOgilvy LogoGoogle Logo…") — the converter took the text of every `<title>` in the migrated page, including the logo-wall SVG titles; caught by optimize `seo/title-length` P3, fixed to the captured `Frame.io | Pricing`.
- proposed change: `skills/deploy/SKILL.md` metadata step (and the converter it drives) — read the title from `head > title` only, or from `current/pages/<slug>.json#title`; add a delivery-lint check that the metadata Title equals the captured title.
- status: pending

### Out-of-scope internal links shipped as root-relative 404s
- failure class: capture-gap (scope boundary, links)
- evidence: 2026-12-10, `verify.mjs` failed 9/17 pages on 48 root-relative targets outside the fixed page plan (/features/*, /case-studies/*, /enterprise/*, /privacy, locale roots), including 45 hrefs in /nav and /footer; repointed to https://frame.io in E2.
- proposed change: `skills/deploy/scripts/localize-links.mjs` — add an out-of-scope mode that rewrites root-relative hrefs NOT in the content map back to the source host, and run it at convert time in C-deliver so E2 finds nothing.
- status: pending

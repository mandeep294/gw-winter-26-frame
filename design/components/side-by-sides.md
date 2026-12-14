---
id: side-by-sides
version: 0.1.0
lifecycle: interim
---

# Side by sides (source SideBySides_* / SideBySideItem_*)

## 1. Requirements

## 2. Rules and reasons

reconstructive over rows:
one row per item, two cells: the image cell and the text cell. The cell order sets the
layout: image first = text on the right, text first = text on the left. The text cell
holds a heading + body paragraph(s) (+ optional CTA paragraphs), or, in the `bleed`
variant, touts (icon paragraph, heading, body — segmented on headings).

Section head: the default content (eyebrow paragraph, heading, lede) authored right
before the block is moved into the block as its lockup (EW8).

Variants: `bleed` (glass-framed screenshot running off the page edge, touts beside it),
`covered` (extra room below, pulled under the next, covering section),
`head-left` (head on 8 columns; default centred).

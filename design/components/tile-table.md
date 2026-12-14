---
id: tile-table
version: 0.1.0
lifecycle: interim
---

# Tile table (source TileTable_* + LogoTextItem_*)

## 1. Requirements

## 2. Rules and reasons

reconstructive: a heading row opens a
group (its title); every following row is one tile of that group — an icon or logo image
and an optional label paragraph (a tile without a label is logo-only).

The heading authored right before the block (default content) becomes the table header
over a keyline. From 768px an anchor list of the groups sits beside them, sticky, and
marks the group in view. The source tiles open a resource dialog whose content is not
part of the page: they are kept as the same, inert buttons.

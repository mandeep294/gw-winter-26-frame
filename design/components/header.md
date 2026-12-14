---
id: header
version: 0.1.0
lifecycle: interim
---

# Header

## 1. Requirements

## 2. Rules and reasons

the frame.io site header (announcement bar, main nav, hover mega-menus,
mobile drawer, scroll states), template-slotted from the authored /nav document.
Contract: design/components/header.json

/nav sections, in order (default content only):
  1. announcement (optional): one paragraph, usually a link
  2. brand: the logo link (`:frameio-logo:` icon)
  3. menu: a list; an item with a nested list opens a mega panel whose columns
     are its sub-items (column label + list of links); a plain link item is a link
  4. tools: paragraphs — plain links (the last one is the account link, repeated in
     the mobile bar), a **bold** link (the trial CTA), an icon link (`:adobe:`)
Page metadata `banner`: `none` hides the announcement; a path (/fragments/x)
replaces it with that document's first section.

@ew-exempt presentational clones — the mega-panel title (the item label) and the
  mobile-bar account link are stripped clones of authored nodes (EW4)

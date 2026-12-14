---
id: faq
version: 0.1.0
lifecycle: interim
---

# FAQ (source Faq_* / AccordionItem_* / FaqItem_*)

## 1. Requirements

## 2. Rules and reasons

reconstructive: one row per item,
question cell (a heading or paragraph) + answer cell (paragraphs, lists, links).
A two-cell-less item falls back to "first element = question, the rest = answer".

Title: the heading authored as default content right before the block is moved into
the block (EW8); a Shift+Enter line break in it shows from 768px up.

EW7: the question stays the authored heading; its text sits in a focusable
role="button" span with the chevron (no <button> hosts authored text).

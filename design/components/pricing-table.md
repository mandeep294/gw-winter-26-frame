---
id: pricing-table
version: 0.1.0
lifecycle: interim
---

# Pricing table (source PricingTable_*)

## 1. Requirements

## 2. Rules and reasons

reconstructive: a title row (h2), a plans row (an empty first cell, then one cell per
plan: name, price line, CTA), category rows (h3) each followed by feature rows (the
feature, then one value per plan: text, ✓ or —), and a notes row of footnotes.

From 768px the plans are columns under a sticky header; on phones one plan shows at a
time, chosen in a centred switcher, with its CTA in a bar that slides up while the table
is in view. The phone slides and the CTA bar are presentational copies of the authored
desktop table. Category panels carry their measured integer heights, as the source does.

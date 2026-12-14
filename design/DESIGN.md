---
name: "Frame.io"
colors:
  grey-100: "#fcfcfc"
  grey-97: "#f5f5f8"
  grey-95: "#f0f0f7"
  grey-90: "#dedfee"
  grey-88: "#d5d6ea"
  grey-80: "#c1c2d9"
  grey-70: "#a3a4bf"
  grey-60: "#81859f"
  grey-50: "#6a6b83"
  grey-05: "#0d0d18"
  grey-00: "#000000"
  iris: "#8952fd"
  cobalt: "#5b53ff"
  sky: "#6199f6"
  slate: "#4f5167"
  accent: "#8952fd"
  background-color: "#000000"
---

# Frame.io

<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-12-10T06:32:01Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/pages/
  synthesizedInputs: []
  stardustVersion:  0.55.0
-->

# Frame.io — captured design system

## Overview

Frame.io's marketing site is a dark, product-led surface: near-black
canvases (#000000 page, #12131d cards) carry off-white FrameGothic type
(#fcfcfc), with translucent lavender-white secondary copy
(rgba(234,234,255,.5–.7)). Brand colour is used sparingly — a violet
(#5b53ff) announcement bar above the header, violet/blue accents in
eyebrows (#6199f6, #6369ff) and a purple arc glow in the closing
"BookEnd" band on every page. Imagery is product UI screenshots and
video on dark glass panels. Voice is short, confident, creative-pro:
"One platform for all your creative work."

## Colors

- Background #000000; surface #12131d; translucent surface rgba(13,13,24,.8)
  (footer, glass panels).
- Text: primary #fcfcfc, secondary rgba(234,234,255,.5), tertiary
  rgba(233,233,255,.7), muted #a3a4bf.
- Brand: primary violet #5b53ff (announcement bar, eyebrows), accent blue
  #6199f6, accent violet #6369ff, soft link #d5d6ea.
- Lines: #2e2f40 (tables), rgba(189,189,244,.1) (card borders),
  rgba(157,157,255,.05) (subtle fills).

## Typography

One family carries everything: FrameGothic (proprietary, variable 400–600),
fallback metrics-adjusted. Headings are 600 (h1 80px, h2 48px, h3 38px,
h4 32px, h5 20px); h6 is used as a 15px/500 card title. Body copy 18px/400,
small copy 15px. NeueMachinaInktrap and Inter are loaded for isolated
display/UI uses. The size ladder is ad-hoc (no single modular ratio).

## Layout

Centered content column inside full-bleed dark sections; generous section
padding (~120px desktop); two-up side-by-side media/text rows, three- and
four-up tout grids, bento card grids, logo walls, FAQ accordions. Mobile
stacks every grid to a single column.

## Elevation & Depth

Depth comes from translucency and glow, not shadows: glass panels with
backdrop blur, a purple radial glow, dimmed overlays on media.

## Shapes

10px radius on cards and media; 100px pill radius on buttons and chips.

## Components

- Site header: announcement bar (violet), logo, Features / Enterprise /
  Resources / Pricing mega-menus, Contact Us, Sign In, Start Free Trial pill.
- Hero (standard, gradient, screen variants), Touts, SideBySides,
  TextOverImage, SpeedBump quote, LogoWall, Bentos/FeatureCard, FAQ
  accordion, Pothole CTA, PricingOverview/PricingCard/PricingTable,
  CardGridEditorial + Carousel, TileTable.
- BookEnd closing CTA band with purple arc, then the site footer (link
  groups, Adobe logo, language selector, legal).

## Do's and Don'ts

- Do keep surfaces dark and type off-white; brand violet is an accent.
- Do use pill buttons and 10px card radii.
- Don't introduce shadows or light sections — the site has none.
- Don't reword captured copy.

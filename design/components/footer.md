---
id: footer
version: 0.1.0
lifecycle: interim
---

# Footer

## 1. Requirements

## 2. Rules and reasons

the frame.io site footer (link groups, legal row, language selector,
socials, scroll-linked slide-in), template-slotted from the authored /footer document.
Contract: design/components/footer.json

/footer sections, in order (default content only):
  1. brand: the logo link (`:frameio-logo:` icon)
  2. groups: pairs of a label paragraph and a list of links
     (a `#talk-with-sales` link is the sales-modal trigger)
  3. legal: a paragraph (`:adobe:` link + copyright), then a list of legal links
     (a `#cookie-preferences` link is the consent-preferences trigger)
  4. language: a label paragraph, then a list of locale links (`/` = English (US),
     `/de-de/` …); each link is pointed at the current page in that locale
  5. socials: icon links (`:instagram:` …)

@ew-exempt presentational clone — the language trigger shows a stripped clone
  of the active locale's name (EW4)

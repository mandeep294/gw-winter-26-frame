# Martech hand-off

Everything below is scaffolded **off**. To ship it, set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json`, then re-run `deploy/scripts/martech-scaffold.mjs` and `dynamics/scripts/dynamics-check.mjs` to confirm the enabled tags load. Enabled tags load on `frame.io` only; preview with `?martech=on` (add `&consent=accept` to grant every category).

## Consent

- **CMP:** OneTrust · `data-domain-script` = `42bd8eaa-3d2a-4607-bd4d-1746a6d7dc0c`
- **Model `per-tag`:** the source loads the tag manager ungated and gates each tag inside it by consent group. Keep it: leave every route `category` null.
- **Categories:** no CMP configuration read — run `spec-martech.mjs` first, or decide categories with the owner.

## Routes

| id | vendor | src | CMP groups listing its host | enabled |
|---|---|---|---|---|
| adobe-launch | Adobe Launch | `https://assets.adobedtm.com/d4d114c60e50/a0e989131fd5/launch-5dd5dd2177e6.min.js` | — | false |
| google-tag-manager | Google Tag Manager | `https://www.googletagmanager.com/gtm.js?id=GTM-T2RZSWS&l=dataLayer` | — | false |

Also seen, not routed (loaded by the tag manager or inline on the source — confirm each still fires): analytics: Google Analytics / Ads · marketing: ad / retargeting pixel.

## Rewrite before go-live

These read the old URLs or DOM and will not match the migrated pages:
- data element `digitalData.primaryEvent.eventInfo.interaction` — selectors `[id=`, `[daa-im] [daa-ll],[daa-im][daa-ll],[data-daa-im] [data-daa-ll],[data-daa-im][data-daa-ll]`
- data element `alloy_pageView` — selectors `meta[name=`
- data element `enableFeds` — selectors `#feds-script`
- data element `alloy_event` — selectors `meta[name=`

## Data layer

The source pages expose `dataLayer`, `digitalData`; keep the same global names.
Rules in Google Tag Manager were not parsed. Read each library listed in `martech/tags.json` and record its rules and data elements in the contract's `tagNotes`, keyed by tag manager, each citing where it was read (`from`); until then their triggers and events come from the tagging plan.
Ask the owner for the tagging plan (solution design reference): each event, its payload and the interaction that pushes it. With it, add each push in the block that owns the interaction.

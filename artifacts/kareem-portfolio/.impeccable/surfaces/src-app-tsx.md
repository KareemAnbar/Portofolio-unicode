---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Souvenir store extension

## Surface
- **Primary target:** `artifacts/kareem-portfolio/src/App.tsx`
- **Mode:** Persuade
- **Scope:** Add a bilingual Kuwait-souvenir storefront section and persistent cart to the existing one-page portfolio.
- **Audience and task:** Portfolio visitors browse souvenirs, compare AED prices, add items, and review quantities and subtotal.
- **Content:** Four starter items with Arabic and English names: Kuwait Towers postcard set (18 AED), Sadu-pattern magnet (29 AED), pearl-diver keychain (45 AED), and wooden dhow keepsake (68 AED). These are sample listings and prices, not confirmed inventory.
- **Constraints:** Preserve the portfolio’s Arabic-first language behavior, light/dark themes, responsive navigation, and Signal Bridge identity. Do not add payment behavior yet. Keep checkout visibly unavailable until Stripe is connected.
- **Unresolved:** Real inventory, product photography, shipping, tax, and Stripe checkout setup.

## Direction contract

**THESIS:** Make the souvenir catalog feel like a natural extension of a portfolio about Kuwait, engineering, and systems. Refuse generic marketplace chrome; give each item a clear, illustrated identity.

**OWN-WORLD:** Inherit Signal Bridge: marine and glacier surfaces, restrained cyan signals, thin rules, precise typography, and balanced Arabic/English direction. Product art uses authored line-led illustrations rather than generic icon tiles.

**STORY:** Visitors discover four sample Kuwait souvenirs with fixed sample AED prices, add and remove items, adjust quantities, and see a live subtotal. The cart persists locally. Checkout remains visibly disabled and explains that Stripe is not connected.

**FIRST VIEWPORT:** At the store section, show a concise Kuwait-souvenir introduction, the cart summary and its action, then the first complete product row. On phones, keep the cart action reachable without horizontal scrolling.

**FORM:** A local section added to the existing portfolio, inheriting its established visual world; `seed: none (pinned)` — “Signal Bridge” and the existing bilingual, one-page portfolio structure.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

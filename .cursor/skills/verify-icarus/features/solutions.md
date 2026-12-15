# Solutions

The solutions catalog lists the products a visitor can open. Leaseting shows the working screens. Keep Inv shows a published one-time price.

## Sub-features

- `solutions-index` lists Leaseting and Keep Inv on `/solutions`.
- `solutions-leaseting` opens the Leaseting page from its card.
- `solutions-keepinv` opens Keep Inv and shows the published price.
- `solutions-screens` moves the Leaseting screenshot carousel by its controls.
- `solutions-fallback` follows `Tell us about it` to the contact page.

## How to get to it (user POV)

- Choose `Solutions` in the header bar named `Main`, or in the footer.
- On the home page, choose `See what's already running`.
- On `/solutions`, choose the Leaseting card or the Keep Inv card.

## Driving it with the browser

Preconditions:

- Doctor prints `ok` for `http://127.0.0.1:4173`.
- Viewport is 1280x800 after a fresh navigation.
- Pause the Leaseting carousel before asserting which screen is showing. Autoplay advances every 7 seconds.

- **Index.** Open `http://127.0.0.1:4173/solutions`. The h1 reads `Software already running in Philippine businesses`. The page has a link to `/solutions/leaseting` whose text includes `Leaseting` and `Quoted after the demo`, and a link to `/solutions/keepinv` whose text includes `Keep Inv`, `Live`, and `From ₱1,499, one payment`.
- **Leaseting card.** Click the link whose href is `/solutions/leaseting`. The h1 reads `Leaseting`. The line `The month-end billing run, done in one pass.` is visible. The page does not show a peso price. The hero link `Book a Free Demo` points at `/contact`.
- **Screens.** On `/solutions/leaseting`, scroll the carousel named `Screens from the Leaseting build` into view. Click the button named `Pause`. Its label becomes `Play` and `aria-pressed` is true. The visible slide label includes `1 of 4: Morning view` (or whichever tab is current: `Morning view`, `Floor plan`, `Tenant ledger`, `Move-in`). Click `Next screen`. The slide label advances to the next tab name and the heading under the tabs changes to that chapter. Click the tab `Move-in`. The slide label reads `4 of 4: Move-in` and the heading `A move-in that already knows the rules here` is visible.
- **Keep Inv card.** Open `/solutions` again and click the link whose href is `/solutions/keepinv`. The h1 reads `Keep Inv Inventory and POS you pay for once`. The text `Live product` is visible, and `₱1,499 one-time, lifetime access` is visible in the hero.
- **Price list.** Scroll to the heading `One payment. Yours for life.` The four package names are visible: `Software License` at `₱1,499`, `Counter Bundle`, `Counter & Stockroom`, and `RFID Sweep`.
- **Fallback.** On `/solutions`, click `Tell us about it`. The URL is `/contact`.
- **Proof.** Save `artifacts/solutions/index.aria.txt` and `index.png` on the catalog. Save `artifacts/solutions/leaseting-screen.aria.txt` and `leaseting-screen.png` after `Next screen`, with the new slide label visible. Save `artifacts/solutions/keepinv-price.aria.txt` and `keepinv-price.png` with `₱1,499` and `Software License` in frame. `meta.txt` names `solutions` and the entry points you used.

## Gotchas

- Each catalog card is one link. Its accessible name is the whole card: name, blurb, and pricing. Match on href `/solutions/leaseting` or `/solutions/keepinv`, then confirm the pricing words.
- Leaseting publishes no price. `Quoted after the demo` on the card is the pricing line. A peso figure on that page is a failed check.
- Keep Inv's h1 accessible name includes both lines: `Keep Inv` and `Inventory and POS you pay for once`.
- The carousel autoplays every 7 seconds unless it is paused, hovered, focused, or the visitor has reduced motion. Pause before you read the slide label. Hovering the carousel also holds autoplay, so a pointer left on the band will keep the same slide without a Pause click. Assert `Play` / `aria-pressed` so the pause itself is what you proved.
- Reduced motion hides the Pause control because nothing is autoplaying. If Pause is absent, say so, and still move slides with `Next screen` and the named tabs.
- `Next screen` wraps. After `Move-in`, the next slide is `Morning view`.
- Off-screen slides are `inert`. Assert the slide whose label is exposed, not a heading that is only in the DOM for a hidden slide.

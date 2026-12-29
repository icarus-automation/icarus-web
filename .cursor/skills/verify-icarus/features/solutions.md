# Solutions

The solutions catalog lists the products a visitor can open. Leaseting asks for a Messenger message and shows the working screens. Keep Inv shows a published one-time price.

## Sub-features

- `solutions-index` lists Leaseting and Keep Inv on `/solutions`.
- `solutions-leaseting` opens the Leaseting page from its card.
- `solutions-keepinv` opens Keep Inv and shows the published price.
- `solutions-leaseting-demo` runs the Rive floor plan on Leaseting from overdue to paid and back.
- `solutions-fallback` follows `Tell us about it` to the contact page.

## How to get to it (user POV)

- Choose `Solutions` in the header bar named `Main`, or in the footer.
- On the home page, choose `See what's already running`.
- On `/solutions`, choose the Leaseting card or the Keep Inv card.

## Driving it with the browser

Preconditions:

- Doctor prints `ok` for `http://127.0.0.1:4173`.
- Viewport is 1280x800 after a fresh navigation.

- **Index.** Open `http://127.0.0.1:4173/solutions`. The h1 reads `Software already running in Philippine businesses`. The page has a link to `/solutions/leaseting` whose text includes `Leaseting` and `Quoted after the demo`, and a link to `/solutions/keepinv` whose text includes `Keep Inv`, `Live`, and `From ₱1,499, one payment`.
- **Leaseting card.** Click the link whose href is `/solutions/leaseting`. The h1 reads `Know who's paid. At a glance.` The hero link `Message us on Messenger` has an href that starts with `https://m.me/` and carries a `?text=` message. The hero link `Email us` has href `mailto:acegabriel0809@gmail.com`. The line `Usually replies within a few hours` is visible. No link on the page body or header points at `/contact`.
- **Video.** The hero has an iframe titled `Leaseting promo video` whose src starts with `https://www.youtube-nocookie.com/embed/`. It is beside the text at 1280 and under the buttons on a phone. It is the only iframe on the page. Press play and the video runs.
- **Demo.** On `/solutions/leaseting`, scroll to the heading `Try it yourself.` The strip under the plan reads `Unit 3F owes ₱18,500.` Click `Open unit 3F`, then `Record payment`, then `Reset`. The strip reads `Unit 3F is paid` before the reset and returns to `Unit 3F owes ₱18,500.` after it.
- **Keep Inv card.** Open `/solutions` again and click the link whose href is `/solutions/keepinv`. The h1 reads `Keep Inv Inventory and POS you pay for once`. The text `Live product` is visible, and `₱1,499 one-time, lifetime access` is visible in the hero.
- **Price list.** Scroll to the heading `One payment. Yours for life.` The four package names are visible: `Software License` at `₱1,499`, `Counter Bundle`, `Counter & Stockroom`, and `RFID Sweep`.
- **Fallback.** On `/solutions`, click `Tell us about it`. The URL is `/contact`.
- **Proof.** Save `artifacts/solutions/index.aria.txt` and `index.png` on the catalog. Save `artifacts/solutions/leaseting-screen.aria.txt` and `leaseting-screen.png` with the demo strip reading `Unit 3F is paid`. Save `artifacts/solutions/keepinv-price.aria.txt` and `keepinv-price.png` with `₱1,499` and `Software License` in frame. `meta.txt` names `solutions` and the entry points you used.

## Gotchas

- Each catalog card is one link. Its accessible name is the whole card: name, blurb, and pricing. Match on href `/solutions/leaseting` or `/solutions/keepinv`, then confirm the pricing words.
- Leaseting publishes no price. `Quoted after the demo` on the card is the pricing line. The peso figures on its page are sample rents and balances, never a price for Leaseting.
- Keep Inv's h1 accessible name includes both lines: `Keep Inv` and `Inventory and POS you pay for once`.
- The demo loads about 400px before it scrolls into view and needs WebGL2. Without it, a still picture stays up and the strip says so.
- With reduced motion on, the demo waits for `Start the demo`.

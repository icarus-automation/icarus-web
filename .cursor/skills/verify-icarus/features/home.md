# Home

The home page introduces the studio and sends a visitor either to book a demo or to the solutions catalog. Three services sit further down the page.

## Sub-features

- `home-hero` shows the landing headline and the illustration.
- `home-book` follows `Book a Free Demo` from the hero to `/contact`.
- `home-solutions` follows `See what's already running` to `/solutions`.
- `home-services` shows the three service titles.

## How to get to it (user POV)

- Open the site root.
- Choose the lockup named `Icarus.Automation, home` in the header or the footer.

## Driving it with the browser

Preconditions:

- Doctor prints `ok` for `http://127.0.0.1:4173`.
- Viewport is 1280x800 after a fresh navigation.

- **Open home.** Navigate to `http://127.0.0.1:4173/`. The h1 reads `Automation that works as hard as you do.` The image alt is `Icarus illustration, winged figure rising toward the sun`. A link named `Book a Free Demo` and a link named `See what's already running` are both in the page.
- **Book from the hero.** Snapshot, then click the `Book a Free Demo` link that sits with `See what's already running` (the hero), not the one in the navigation named `Main` and not the one in the dark band at the bottom. The URL is `/contact` and the heading `Book your free demo` is visible.
- **Solutions from the hero.** Return home and click `See what's already running`. The URL is `/solutions` and the h1 reads `Software already running in Philippine businesses`.
- **Services.** Return home and scroll the heading `Workflow Automation` into view. The same region also shows `Web & System Integration` and `IoT & Embedded`.
- **Proof.** Save `artifacts/home/hero.aria.txt` and `artifacts/home/hero.png` from the loaded home page before leaving it. Save `artifacts/home/contact.aria.txt` after the hero demo link, and `artifacts/home/solutions.aria.txt` after the solutions link. `meta.txt` names `home` and which entry you used.

## Gotchas

- `Book a Free Demo` is also in the bar named `Main` and in the closing band. The hero proof is the link grouped with `See what's already running`.
- The header lockup and the footer lockup share the accessible name `Icarus.Automation, home`. The header one is the home entry from the top of the page.
- Lenis smooth-scrolls the document. Scroll a heading into view by ref. A wheel gesture over the page is not a reliable way to reach the services.
- The hero heading fades in. A snapshot in the first moment after load can omit the h1. Snapshot again until `Automation that works as hard as you do.` is present.
- The services block is below the hero. A viewport screenshot of the hero does not prove the three titles.

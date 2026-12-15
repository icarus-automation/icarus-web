# FAQ

The FAQ page answers the questions visitors ask before a demo. Each question toggles on its own, and more than one can stay open.

## Sub-features

- `faq-heading` shows the page title and the link into booking.
- `faq-default` leaves the first answer open on arrival.
- `faq-multi` opens a second answer without closing the first.
- `faq-close` collapses an open answer with a second click.
- `faq-ask` follows `Ask us anything` to `/contact`.

## How to get to it (user POV)

- Choose `FAQ` in the header bar named `Main`.
- Choose `FAQ` in the mobile drawer.
- Choose `FAQ` in the footer navigation named `Footer`.
- Open `/faq` directly.

## Driving it with the browser

Preconditions:

- Doctor prints `ok` for `http://127.0.0.1:4173`.
- Viewport is 1280x800 after a fresh navigation, unless you are on the mobile entry.
- Arrive with a fresh document so the accordion is in its initial state. The first question starts open.

- **Header entry.** From `/`, click `FAQ` in the navigation named `Main`. The URL is `/faq` and the h1 reads `The questions we hear most`.
- **Footer entry.** From a fresh `/faq` load is not required for this hop. From `/`, scroll to the navigation named `Footer` and click `FAQ`. The same h1 is shown.
- **Mobile entry.** At 390px width, open the drawer with `Open menu` and click `FAQ` in the navigation named `Mobile`. The dialog closes and the FAQ h1 is shown. Restore the desktop viewport afterward.
- **Default open.** On a fresh `/faq`, the button `How soon can it go live?` has `aria-expanded` true. A region labelled by that button contains `3 to 7 days`.
- **Second answer.** Click the button `How does payment work?`. That button's `aria-expanded` is true and its region contains `50% to start and 50% on delivery`. The first button stays expanded and `3 to 7 days` is still present.
- **Close.** Click `How soon can it go live?` again. Its `aria-expanded` is false and `3 to 7 days` is gone. `How does payment work?` stays expanded.
- **Ask.** Click `Ask us anything`. The URL is `/contact` and the heading `Book your free demo` is visible.
- **Proof.** Save `artifacts/faq/default.aria.txt` on arrival, then `artifacts/faq/payment.aria.txt` and `payment.png` after the second answer is open and the first is still open. Save `artifacts/faq/closed.aria.txt` after the first answer is collapsed. `meta.txt` names `faq` and the entry points you drove.

## Gotchas

- The first question starts open. A snapshot that shows it open only proves the initial state. Open a second question, and close the first, before calling the accordion verified.
- Closing removes the answer from the tree. The region is not merely hidden. After a close, the answer text is absent.
- Several answers can stay open. Opening `How does payment work?` must not collapse `How soon can it go live?`.
- The answer panel animates open. The snapshot that first shows `aria-expanded` true can arrive before the region and its answer text. Snapshot again until the region text is present. Do not wait a fixed time and assume it finished.
- A snapshot taken in the first moment after navigation can omit the h1 and `Ask us anything`. Those sit in the entrance fade. Snapshot again until the h1 reads `The questions we hear most`.
- `next dev` paints a small Next.js mark in the corner and may add an empty alert to the snapshot. Leave it. It is not part of the page.
- Questions are buttons inside headings. Match the button name, not a nearby paragraph.
- `Ask us anything` is a separate entry to `/contact`. Proving the accordion does not prove that link.

# Navigation

The header moves a visitor between the main sections. Industries opens a panel on desktop and a labelled group in the mobile drawer. The footer repeats the same destinations as links.

## Sub-features

- `nav-main` follows Solutions, Philosophy, Success Stories, and FAQ from the bar named `Main`.
- `nav-industries` opens the Industries panel and follows Real Estate.
- `nav-industries-soon` shows Grocery as a named row with `Soon` and no link.
- `nav-escape` closes the Industries panel from the keyboard.
- `nav-home` returns home from the lockup.
- `nav-mobile` opens the drawer under 1024px, follows Real Estate, and closes.
- `nav-footer` follows the same labels from the navigation named `Footer`.

## How to get to it (user POV)

- The header is on every page. Desktop (1024px and up) shows the bar named `Main`. Narrower widths show `Open menu`.
- The footer navigation named `Footer` is on every page.

## Driving it with the browser

Preconditions:

- Doctor prints `ok` for `http://127.0.0.1:4173`.
- Desktop steps use a 1280x800 viewport and a fresh navigation after the metrics change.
- Mobile steps use a 390x844 viewport with `mobile` true, then a fresh navigation. Restore 1280x800 before the next desktop step.

- **Solutions.** In the navigation named `Main`, click the link named `Solutions`. The URL is `/solutions` and the h1 reads `Software already running in Philippine businesses`.
- **Philosophy.** Click `Philosophy` in `Main`. The URL is `/philosophy` and the h1 reads `Our Philosophy`.
- **Success Stories.** Click `Success Stories` in `Main`. The URL is `/success-stories` and the heading `What we built with clients` is visible, with a link `Back to home`.
- **FAQ.** Click `FAQ` in `Main`. The URL is `/faq` and the h1 reads `The questions we hear most`.
- **Industries panel.** Click the button named `Industries` in `Main`. `aria-expanded` is true and the region `industries-panel` is visible. A link whose href is `/industries/real-estate` shows the name `Real Estate`. The text `Grocery Stores & Supermarkets` is visible with `Soon` beside it, and that row is not a link.
- **Real Estate.** Click the Real Estate link in the panel. The URL is `/industries/real-estate` and the h1 reads `Every unit, tenant and payment in one system`. The panel is closed on the new page.
- **Escape.** Open Industries again and press Escape. `aria-expanded` on the Industries button is false and `industries-panel` is gone.
- **Home.** Click the link named `Icarus.Automation, home` in the header. The URL is `/` and the home h1 is back.
- **Mobile drawer.** At 390px width, the bar named `Main` is absent and a button named `Open menu` is present. Click it. A dialog named `Menu` appears, with a navigation named `Mobile`. `Real Estate` is a link to `/industries/real-estate`. `Grocery Stores & Supermarkets` shows `Soon` and is not a link. Click `Real Estate`. The URL is `/industries/real-estate` and the dialog is gone.
- **Close the drawer.** Open the menu again and press Escape. The dialog named `Menu` is gone. The button named `Open menu` is the control that remains.
- **Footer.** At desktop width, scroll to the navigation named `Footer`. It contains links named `Solutions`, `Industries`, `Philosophy`, `Success Stories`, and `FAQ`. Click `Industries`. The URL is `/industries/real-estate`. Footer Industries is a direct link, unlike the header button.
- **Proof.** Save `artifacts/navigation/main-faq.aria.txt` and `main-faq.png` on `/faq`. Save `artifacts/navigation/industries.aria.txt` and `industries.png` while the desktop panel is open, including the `Soon` row. Save `artifacts/navigation/mobile.aria.txt` and `mobile.png` while the drawer is open. `meta.txt` lists each entry point you drove.

## Gotchas

- The header Industries control is a button. It has no href. The footer Industries control is a link to `/industries/real-estate`. The mobile drawer prints Industries as a label, and the rows under it are the destinations.
- Hover opens the desktop panel after 120ms and closes it after 200ms. Click the Industries button, then snapshot. A hover that ends before the click closes the panel under you.
- Escape closes the panel and returns focus to the Industries button. Escape also closes the mobile drawer.
- One control is named `Close menu`: the X inside the dialog. The dim backdrop also closes the drawer but has no name. Escape is the close path to assert, and it returns focus to `Open menu`.
- `Grocery Stores & Supermarkets` has no page. Finding no href there is the expected state.
- The header lockup and the footer lockup share the name `Icarus.Automation, home`.

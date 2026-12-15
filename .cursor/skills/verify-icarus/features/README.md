# Icarus.Automation verification map

This directory is the maintained source for verifying visitor-facing behavior of the marketing site. Read this index, then use the matching feature file as the recipe.

## Baseline preconditions

- Launch with `node .cursor/skills/verify-icarus/scripts/verify.mjs launch`.
- The only instance this map drives is `http://127.0.0.1:4173`, pid recorded in `.cursor/skills/verify-icarus/.run/state.json`.
- There is no database and no seeded content. Copy comes from the repo.
- Run `node .cursor/skills/verify-icarus/scripts/verify.mjs doctor` and require `ok` before driving.
- Never drive port 3000, and never drive a server this run did not start.
- Desktop steps use a 1280x800 viewport. The main nav is `lg` (1024px) and up. Below that, only the mobile drawer exists.

## Driving conventions

- Start every recipe from `/` on a healthy server unless its preconditions say otherwise.
- Prefer the accessible name and the href from `browser_snapshot`. Snapshot again after every navigation or click before the next ref is used.
- After a navigation, snapshot until the page heading is present. Reveal animation starts at opacity 0, and the accessibility tree drops those nodes until the fade finishes (about 0.7s) and until the block has entered the viewport. The accordion on `/faq` is outside that animation, so its buttons can appear before the h1.
- Treat link text and headings in the feature files as literal.
- Drive the browser only through `cursor-ide-browser`.
- Lock the browser before interacting and unlock when the drive is finished.
- Leave proof files in `.cursor/skills/verify-icarus/artifacts/`. Cleanup removes the server and `.run/`, and leaves artifacts in place.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the final screen.
- UI proof is an accessibility snapshot plus a screenshot that shows the site name or the page heading.
- Record the feature id and the entry point in `meta.txt` beside those files.
- Report an unreachable path with the command you ran and the unmet precondition.
- Do not report a skipped entry point as verified through a different path.

## Feature entry contract

Each feature file starts with an H1 and one paragraph, then exactly four H2 sections: `Sub-features`, `How to get to it (user POV)`, `Driving it with the browser`, `Gotchas`.

## Features

- [Home](./home.md) covers the landing hero, the two hero paths, and the three services.
- [Navigation](./navigation.md) covers the desktop bar, the Industries panel, the mobile drawer, and the footer.
- [Solutions](./solutions.md) covers the catalog, Leaseting, Keep Inv pricing, and the screenshot carousel.
- [Book a demo](./book-demo.md) covers the contact channels and the booking embed.
- [FAQ](./faq.md) covers the accordion: default open, several open at once, and close.

## Routes asserted from those features

Navigation lands on `/philosophy` (heading `Our Philosophy`), `/success-stories` (heading `What we built with clients`), and `/industries/real-estate` (heading `Every unit, tenant and payment in one system`). Those pages do not have their own feature files yet. A change that is local to one of them still needs a drive of that destination, recorded under `artifacts/navigation/`.

## Not mapped

`/blog` is a coming-soon page omitted from the nav and the sitemap. `/privacy/facebook-post-automation` is a legal page with no nav entry. Neither is part of this map until a visitor can reach it from the site.

---
name: verify-icarus
description: Drive the Icarus.Automation marketing site (icarus-web) in a browser and prove a visitor-facing page behaves. Use when changing routes, navigation, copy a visitor reads, the contact page, the FAQ, a solution page, or the home page, and before calling that UI work done.
---

# Verify the Icarus.Automation site

The primary surface is the public marketing site: a Next.js App Router app with no database, no login, and no seed data. Other surfaces exist only as build scripts (`npm run logos`, `npm run og`) and are out of scope here.

Pages are server-rendered from `content/` plus a few inline pages. There is no Playwright or Cypress suite. Drive the site with the Cursor browser tools (`cursor-ide-browser`) against a dev server this skill starts on `http://127.0.0.1:4173`.

Two `next dev` processes cannot share this checkout. They both write `.next`, and the second one fails the dev lock or corrupts the cache. This skill always binds `127.0.0.1:4173` and records the pid it spawned. It will not attach to port 3000, and it will not kill a process it did not start.

## Launch

From the repo root, with dependencies installed (`bun install`, lockfile `bun.lock`):

```
node .cursor/skills/verify-icarus/scripts/verify.mjs launch
```

The helper runs `next dev --hostname 127.0.0.1 --port 4173` with `NEXT_TELEMETRY_DISABLED=1` and `ICARUS_VERIFY=1`, writes the pid to `.cursor/skills/verify-icarus/.run/state.json`, and logs to `.cursor/skills/verify-icarus/.run/server.log`.

Ready means `GET /` returns HTTP 200 and the body contains `Automation that works` (the home h1). The helper waits up to 120 seconds for that. A listening port alone is not ready: the first compile can still be in flight. No migrations and no seed data. The site is usable as soon as that response arrives.

If launch fails because another `next dev` already holds this checkout, stop that process yourself and launch again. The helper will not kill it. If port 4173 is taken by anything else, launch exits without attaching.

Teardown is `cleanup` below. Run it after every attempt, including a failed one, so a broken run does not keep the port.

## Doctor

```
node .cursor/skills/verify-icarus/scripts/verify.mjs doctor
```

Run this first whenever a page looks wrong, and before every drive. Exit 0 prints `ok` plus the URL, pid, port owner, `icarus-landing-page` version, installed `next` version, and `marker=present`. Exit 1 prints `not-ready` and a reason.

Doctor requires all of the following:

- `.run/state.json` exists and its `cwd` is this repo.
- The recorded pid is alive.
- `netstat` shows `127.0.0.1:4173` LISTENING on that pid or a child of it.
- Installed `next` matches the `next` dependency in `package.json` (currently 16.2.10).
- `GET /` is HTTP 200 and contains `Automation that works` and `Icarus.Automation`.

An instance that fails doctor is not worth driving.

## Drive

Read `features/README.md`, then the feature file. Drive the real page. Do not call React state setters, and do not treat a 200 response as proof of a click.

Browser tools live in the `cursor-ide-browser` namespace. Discover a tool's schema with GetDynamicTools before the first call in a session.

1. Run doctor. Stop if it is not `ok`.
2. `browser_tabs` with action `list`.
3. If no tab is open, `browser_navigate` to the feature URL, then `browser_lock` with action `lock`. If a tab is already open, lock first, then navigate.
4. Set a desktop viewport before any desktop step. `browser_cdp` method `Emulation.setDeviceMetricsOverride` with `width` 1280, `height` 800, `deviceScaleFactor` 1, `mobile` false. Navigate to the same URL again. Media queries are read when the document starts, so a metrics change without a navigation still shows the previous layout.
5. `browser_snapshot`. Click and scroll by ref from that snapshot. Pick the ref whose accessible name and URL match the feature file. Refs go stale after the next snapshot. Never reuse a ref, and never click by coordinates. After a navigation, snapshot again until the page heading is present. The heading block at the top of a page has no entrance motion. Blocks further down start at opacity 0 for about 0.7 seconds, and the accessibility tree omits those nodes until they have entered the viewport and the fade finishes.
6. `browser_scroll` with `scrollIntoView` true when the target is below the fold. Lenis owns wheel scrolling on this site, so a wheel delta can move the page when you meant to scroll a nested box.
7. Capture evidence, then `browser_lock` with action `unlock`.

For a mobile step, set `width` 390, `height` 844, `deviceScaleFactor` 2, `mobile` true, navigate again, and restore the 1280x800 viewport before the next desktop step.

`browser_click` needs `ref` plus a short `element` description. `browser_snapshot` with `compact` true drops link URLs. Leave `compact` false so hrefs are visible.

## Evidence

Write proof under `.cursor/skills/verify-icarus/artifacts/<feature-id>/`. Cleanup never deletes this directory.

For each entry point you actually drive, save:

- `<entry>.aria.txt`: the accessibility snapshot after the action, including the resulting state.
- `<entry>.png`: a screenshot of that same state. `browser_take_screenshot` takes a `filename` and the tool result includes a `Saved to:` path (on this machine, under `%LOCALAPPDATA%\Temp\cursor\screenshots\`). Copy that file into the artifact directory. The copy in `artifacts/` is the proof. The temp folder is not.
- `meta.txt`: feature id, entry point, page URL, and the time.

A proof shows the action and the state it produced. A final screenshot with no record of the click is not enough. Where a second view exists (another route, the footer, a heading on the destination page), capture that too.

Do not finish a Google Calendar booking. The contact page embeds the live scheduler. Proving the iframe is present is the whole check. Choosing a slot creates a real appointment.

External links (`mailto:`, `tel:`, Facebook, Trustpilot) are proved by the href on the snapshot. Following them leaves the site and is not a substitute for the on-site result.

The phrase `In development` is not a status this site shows visitors. If a drive finds it in visible copy, record that as a failure.

## Cleanup

```
node .cursor/skills/verify-icarus/scripts/verify.mjs cleanup
```

This kills the pid recorded in `.run/state.json` with `taskkill /PID <pid> /T /F` (the process tree of the server this run started), waits until that pid no longer listens on 4173, then deletes `state.json` and `server.log`. It does not kill by process name. It does not remove `artifacts/`. If no state file exists, it prints `no verification server recorded` and exits 0.

Run cleanup after a failed launch too.

## Helpers

`node .cursor/skills/verify-icarus/scripts/verify.mjs <launch|doctor|cleanup>`

The script resolves the repo by walking up to `package.json` `name` `icarus-landing-page`, so the current directory does not matter. `launch` prints `url`, `pid`, `log`, and `artifacts` on success.

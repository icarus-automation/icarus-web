# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Dependency constraints

- **Do NOT use or install `gsap`** (or its plugins: ScrollTrigger, MotionPathPlugin, etc.). It will never be added to this project. The former `IcarusFlight` component that depended on it has been removed. For any animation, use the already-installed `motion` package (Framer Motion, imported from `motion/react`) plus CSS.

## Copy rules

**No em dashes.** Not in a headline, a subhead, a button, body copy, metadata, an OG
`sub`, or a code comment. The owner has asked for this explicitly and it is not a
style preference to be re-litigated: a dash gets a period, a comma, a colon, or a
rewrite. En dashes are out on the same terms. Copy already in `content/` predates the
rule and has not been swept, so do not treat an existing dash as licence for a new one.

## Typography

Locked decision: **Marcellus** (display) + **Inter** (body) + **Geist Mono** (prices and
technical data). This is settled — the fonts do not change. Alternatives were evaluated
and rejected; do not reopen the question or propose a replacement display face.

Standing rules:

- **Marcellus is display only, one weight (400).** Never pair `font-display` with
  `font-bold` / `font-semibold`, and never use it for body, buttons, or labels.
- **The display face has no `₱`.** Peso figures go in Inter or Geist Mono, never in a
  `font-display` element.

## Adding a "Trusted by" client logo

No code change needed — the strip is generated.

1. Drop the raw logo at `scripts/logo-sources/<slug>.png` (any size, any background).
2. Add one line to `scripts/logos.json`: `{ "slug": "<slug>", "name": "Display Name" }`.
3. `npm run logos`.

That keys out the background, re-inks reverse (white-on-dark) logos to their brand
colour, and rewrites `content/clients.generated.ts` with correct dimensions.
Never hand-edit `content/clients.generated.ts` or the files in `public/assets/trusted-by/`.

If a logo comes out wrong, add an override to its `logos.json` entry:
`opticalH` (make it smaller/larger in the row), `mode` (`"flood"` | `"gradient"` |
`"none"`), `bg` + `tol` (flood seed colour), `ink` (re-ink colour).

## Keep Inv copy is inline, and its prices are stated twice

`/solutions/keepinv` is the one page whose copy is **not** in `content/`. There is no
`content/keepinv.ts`; every headline, feature and price is written in
`components/keepinv/*`, so the page is edited as a page. Do not reintroduce a content
module for it.

The one thing that exists in two places is the price list. `components/keepinv/pricing.tsx`
renders it and `lib/schema.ts` publishes it as schema.org `Offer`s. **Change one and
change the other** — Google prints what it finds in structured data, so the two
disagreeing is worse than either number alone. Never publish a package whose price is
still a placeholder: leave it out of the `Offer` list entirely.

## App screenshots are sized by the box, not by the file

`/solutions/leaseting` renders 1920px captures at 1x. In a full-container frame
(1088 CSS px) that is already an *upscale* on a retina display; in a half-width
frame (~532px) it squeezes the app's 14px UI text down to about 4px. That was the
whole of the page's "the mockups look pixelated" problem, not the captures.

So: **an app screenshot that has to be read runs the full container width**, never
two up. The one exception is the Real Screens collage, described below. Every app
screenshot also carries `quality={90}`, because Next re-encodes to WebP at 75 by
default, which is tuned for photographs and smears 1px UI strokes. Any value used
in a `quality` prop must be listed in `images.qualities` in `next.config.ts` or the
build rejects it.

The captures are 1x and therefore upscaled in that box on a retina display.
Reviewed and accepted, so do not file it as a bug. If a 2x recapture ever lands,
drop it in at the same path and update `SCREEN_W` and `SCREEN_H` in
`content/leaseting.ts`.

## The Real Screens collage on `/solutions/leaseting`

`components/leaseting/screens.tsx`, with its copy in `leasetingScreens` in
`content/leaseting.ts` and its captures in `public/assets/leaseting/`. It replaced
the old full-width carousel (`showcase.tsx`, deleted). The owner asked for it this
way, so do not turn it back into a carousel, tabs, or a stack of full-width captures.

**What it does.** From 1024px the section pins. The floor plan starts alone, whole and
inside the container. As the reader scrolls it shrinks a little, and seven other
screens spread out from behind it, tilted and at different depths, then hold.

- **It is the only section allowed past the page container.** The outer screens run off
  the window and fade or blur at the edges on purpose. Do not pull them back in, and do
  not copy the bleed to another section. The stage clips them, so the page itself must
  never scroll sideways.
- **The small screens are not a sizing mistake.** The floor plan is the one to read, and
  it gets the full width first. The others are there to show range, so each has a short
  label that says what it is.
- **Parking is shown here on purpose**, as the overview and as the gate terminal. That
  parking left the module grid and the pains list (see below) does not apply to this
  section.
- **The gate app is on a handheld terminal, not a phone**, and its label must say
  parking. `parking-terminal-device.png` is a transparent cutout of the real device with
  the app already on its screen, so it is shown as is, with no frame around it.
  Residence Care is the tenant's own phone and gets the bezel in `phone.tsx`.
- **The three lines are facts, not decoration.** Each runs from a room on the plan to
  the screen for that same unit: 104 is top right, 105 is bottom left, and 107 is the
  overdue room to the right of the stairs on the bottom row. The points in `leaders` are
  measured on the captures, so a new capture means measuring them again.
- **No buttons in it.** The Messenger and email pair is in the hero and the closing only.
- **Below 1024px it is the heading, the note, and the floor plan, nothing else.** Nothing
  pins, and the other screens, their labels, and the lines are hidden. The owner asked for
  the swipe row to go, so do not bring it back.
- **The finished layout is plain CSS, and scrolling only plays a transform that ends at
  it.** That is how reduced motion gets the full spread with no pinning. Animate
  transform, opacity, and filter only.

`docs/leaseting-asset-handoff.md` predates this section. Where it describes a carousel,
or says parking is off the page, this section wins.

## Pending work on the Leaseting pages

`docs/leaseting-asset-handoff.md` is the current handoff for `/solutions/leaseting`
and `/industries/real-estate`. Read it before touching either page: it lists the
assets still to land, where each one goes, and the decisions that are settled and
must not be reopened. Delete it once those assets are in.

## How we describe where a product is

`status` on a solution names **how a buyer gets it**, never how finished it is.
"Live" means there is a public way to buy it today — that is Keep Inv and nothing
else. Leaseting is "Rolling out": true, since we are deploying it, and it does not
ask a reader to discount what they are looking at.

**"In development" must not appear anywhere a visitor can read it** — not in a
badge, a metadata description, an OG `sub`, or body copy. That was swept out on
2026-08-24 and should stay out. Two things it is not permission for: claiming
availability, pricing, uptime or customers Leaseting does not have, and shipping
an unbuilt feature unmarked. Where an unreleased
capability genuinely earns a mention, it carries a "Coming next" marker — the
Kit ID-reading line is the only one, and the marker is what keeps it honest.

Only ship a module or a named pain we actually answer. Parking left the Leaseting
grid on 2026-08-24 because it is a separate system, and "Parking on paper" left
the Real Estate pains list with it: agreeing with a reader about a problem and
then offering nothing for it is worse than not raising it.

## SEO and social cards

`content/site.ts` holds the canonical origin (`site.url`). `metadataBase`, every
canonical, `og:url`, `sitemap.xml` and `robots.txt` derive from it — change it in one
place, never inline a URL.

Social cards are generated, not designed by hand:

- **Copy** lives in `content/og.ts`, one entry per route. This is the file to edit when a
  post underperforms.
- **Layout** lives in `lib/og.tsx`. Each route's `opengraph-image.tsx` is a thin wrapper.
  Next renders them at build time, so they cost nothing at request time.
- Headline lines are authored breaks, not wrapped. Keep lines under ~18 characters;
  past that `lib/og.tsx` steps the type size down so it can't collide with the emblem.
- **Cards are set in Marcellus**, matching what the site renders, so a click from
  Facebook lands on the same display face it promised.
- The display face has no `₱`. Prices go in `sub`, which is Inter.
- The logo is `app/_assets/brand-lockup-white.png` — a finished lockup, wordmark and
  mark together, so nothing is set in type beside it. It is white on transparent and
  needs no keying. If it's ever replaced, take the new aspect ratio from the
  `npm run og` output and update `LOGO_RATIO` in `lib/og.tsx`, or it will render
  stretched. The same replacement flows into the navbar and footer lockups
  automatically; nothing else needs touching.

Page metadata must build its `openGraph` through `pageOpenGraph()` in `lib/seo.ts`.
Next replaces the whole `openGraph` field rather than merging it, so a page that
declares one inline silently loses `og:site_name`, `og:type` and `og:locale`.

Structured data lives in `lib/schema.ts` and renders through `components/seo/json-ld.tsx`.
Anything asserted there must also be visible on the page — that is why the phone number
appears in the footer and on `/contact`.

## Where assets live

`public/assets/` holds only what a browser actually requests, and every file there is
named for what it is:

| Folder | Holds |
|---|---|
| `brand/` | **generated** — the navbar and footer lockups, see `npm run og` |
| `illustrations/` | hero, the three `services-plate-*` slices, the classical busts used as review avatars |
| `products/` | product marks, plus `leaseting/` for its app screenshots and Kit art |
| `thumbnails/` | the solution plates on `/solutions`, 1619×971 Canva exports shown whole — see the README in that folder before replacing one |
| `og/`, `trusted-by/` | **generated** — never hand-edit, see `npm run og` / `npm run logos` |

The two product marks need **opposite** treatments and this is a property of the
artwork, not a style choice: Keep Inv's mark is a raster with a baked dark
background and covers a `bg-ink` tile; Leaseting's was redrawn on transparency in
Aug 2026 and is padded onto a light one. `logoGround` in `content/leaseting.ts`
carries it, and every surface that renders a mark reads it. Do not hardcode
`bg-ink` + `object-cover` for a mark again — that combination crops navy artwork
onto a navy ground, which is how it broke last time.

`app/_assets/` is the other half and is **not served**: build-only masters, plus
`reference/` for source art and superseded files. The leading underscore is Next's
private-folder convention, which opts the directory out of the App Router entirely —
without it, a folder under `app/` is a route segment.

The split is only for files a build step consumes and a browser never requests, like
the OG canvas and the favicon source. A multi-megabyte master under `public/` is deploy
weight nobody downloads, which is the whole reason it exists.

**A file belongs in exactly one of the two.** If a page renders it, it lives in
`public/assets/` and nowhere else — do not keep a master alongside it "just in case",
because the copy under `public/` is the one that ships and the other is the one that
silently goes stale. Screenshots and illustrations are rendered directly, so they are
`public/` files, not `_assets/` files.

### Regenerating brand assets

`npm run og` derives, from sources already in the repo:

- `app/_assets/og-canvas-4800.png` (4800×2700) → `public/assets/og/canvas.jpg`, the
  1200×630 plate the cards are composed on.
- `app/_assets/brand-lockup-white.png` → `public/assets/og/logo.png`, the lockup on the
  cards. Trim and resize only; it is already white on transparent.
- the same master → `public/assets/brand/lockup-ink.png` and `lockup-white.png`, the
  navbar and footer lockups. Two files rather than one plus a CSS `invert()`: the
  filter costs a compositing layer on every scroll frame, and the navbar mark has to
  be exactly Ink, not black. Re-inking floods the colour through the existing alpha,
  so the letterforms are never resampled. Both are 240px tall — six times the 40px the
  navbar renders at, which costs nothing for flat two-colour art.
- `app/_assets/brand-avatar-square-2048.png` → `app/icon.png`, `app/apple-icon.png`,
  `app/favicon.ico`. The portrait mark, not the wide lockup — a wordmark does not
  survive a 16px square.
- Inter and Marcellus TrueType into `app/fonts/` (Satori cannot read woff2, and
  `next/font` exposes nothing to it).

Outputs are committed. Only re-run it when one of those sources changes.

## Picking the right models for workflows and subagents
 
Rankings, higher = better. Cost = what you actually pay, not list price. Intelligence = how hard a problem you can hand the model unsupervised. Taste = UI/UX, code quality, API design, copy.
 
| model     | cost | intelligence | taste |
|-----------|------|---------------|-------|
| gpt-5.5   | 9    | 8             | 5     |
| sonnet-5  | 5    | 5             | 6     |
| opus-4.8  | 4    | 7             | 8     |
| fable-5   | 2    | 9             | 9     |
 
How to apply:
- Treat these as defaults: if a cheaper model's output doesn't meet the bar, rerun the work with a smarter model. Judge the output, not the price tag.
- When axes conflict, prioritize intelligence > taste > cost.
- Use gpt-5.5 for bulk/mechanical work — clear-spec implementation, data analysis, migrations.
- Use a model with taste ≥ 8 for anything user-facing — UI, copy, API design.
- Use fable-5 or opus-4.8 to review plans and implementations; add gpt-5.5 as an extra independent perspective when useful.
- Use sonnet-5, opus-4.8, or fable-5 for Claude-side work.
- Reach gpt-5.5 through the `codex-plugin-cc` slash commands:
  - `/codex:review [--base <ref>] [--wait|--background]` — review the current diff or a branch. Use for the reviews case above.
  - `/codex:adversarial-review [--base <ref>] [--wait|--background] <focus text>` — run a steerable, challenge-focused review of tradeoffs, hidden assumptions, and failure modes.
  - `/codex:rescue <task>` — delegate implementation, investigation, or bulk work to Codex. Supports `--model`, `--effort`, `--background`, `--wait`, `--resume`, `--fresh`. Use it for bulk/mechanical work and anything the review commands don't cover — give it a self-contained prompt.
  - `/codex:status [task-id]` / `/codex:result [task-id]` / `/codex:cancel [task-id]` — check, retrieve, or cancel a background job.
- Run Claude models via the Agent/Workflow `model` parameter.
Using gpt-5.5 inside workflows and subagents:
- Use the `codex:codex-rescue` subagent (in `/agents`) as the wrapper for reaching Codex from a workflow or subagent step. Reference it like any other subagent, or call `/codex:rescue [--model gpt-5.5] [--effort <level>] <self-contained task prompt>` directly.
- Run long tasks in the background and poll: `/codex:rescue --background ...` then `/codex:status` / `/codex:result`. Apply the same pattern to `/codex:adversarial-review --background`.
- Set the default model/effort once in `~/.codex/config.toml` (user-level) or `.codex/config.toml` (project-level, trusted projects only):
```toml
  model = "gpt-5.5"
  model_reasoning_effort = "xh"
```
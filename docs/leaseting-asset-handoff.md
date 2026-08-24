# Handoff: pending assets for the Leaseting & Real Estate pages

**Status:** open. Written 2026-08-24, at the end of a session that rebuilt both pages.
**Delete this file once all three assets below are in.** It exists only so the next
session does not have to re-derive the decisions that produced the current pages.

---

## 1. Read this first

Two pages were substantially rewritten. They are near-final; the only outstanding
work is dropping in assets that are being produced outside the repo.

| Page | Route | Band order (top to bottom) |
|---|---|---|
| Product | `/solutions/leaseting` | hero (Kit panel) → screenshot carousel → module grid → **Kit / intelligence band (ink)** → "Fitted to your operation" → CTA |
| Vertical | `/industries/real-estate` | hero → pains → what we build → **intelligence band (ink)** → client proof → CTA |

Both pages are thin — nearly all copy lives in `content/leaseting.ts` and
`content/industries.ts`, and those files carry long comments explaining *why* each
decision was made. **Read the comment above a block before changing the block.**

Everything asked for in that session shipped. What is left is evidence.

---

## 2. The pending assets

### Asset A — Tenant profile showing the delinquency & churn risk score

**Why it matters.** The intelligence band's heading is now *"A filing cabinet cannot
tell you who is about to fall behind."* The risk score is the thing that earns that
line, and right now the claim has no picture. This is the highest-value asset of the
three.

**What the capture should show**
- The existing tenant-profile screen, scrolled so the **risk score panel and the
  billing history are both in frame**.
- A genuinely high-risk subject. Teodoro Alcantara is already the sample tenant with
  ₱34,011.78 outstanding across 5 unpaid bills — a "high risk" score next to that
  ledger is self-evidently doing work. A low score next to a clean ledger proves
  nothing.
- Full browser window, exactly as captured. Do not crop, retouch or composite.

**Where it goes.** `public/assets/products/leaseting/screen-tenant-risk.png`, then
add it to a new `evidence` array on `leasetingKit` in `content/leaseting.ts` and
render it in `components/leaseting/kit.tsx` as a captioned two-up **directly after
the abilities grid and before the Ask Kit screenshot**. The `artifacts` array lower
in the same file is the exact shape and treatment to copy.

**Acceptance:** real `w`/`h` in the content entry (Next reserves the box from them —
wrong numbers are a layout shift), `quality={90}`, a caption that says what the
reader is looking at, and alt text that describes the content rather than naming the
file.

---

### Asset B — Natural-language filter bar mid-query

**Why it matters.** It backs the second half of the "It answers in plain language"
ability. It is also the most demo-able moment in the product: a sentence going in and
a filtered list coming out.

**What the capture should show**
- The filter/search bar with a **real typed sentence visible**, and the filtered rows
  below it in the same frame.
- **The query choice is the whole asset.** Pick something a spreadsheet genuinely
  cannot do in one step — *"tenants in Mabini Court more than 30 days late"* lands;
  *"show all tenants"* does not.

**Where it goes.** `public/assets/products/leaseting/screen-nl-filter.png`, as the
second half of the same captioned two-up as Asset A.

---

### Asset C — "Six spreadsheets vs one system" plate *(optional)*

**Why it is separate.** Assets A and B must be real captures. This one must **not**
be — it is an illustration, and it is the only designed graphic that has a place on
these pages.

**Why real captures beat design art here.** `/solutions/leaseting`'s carousel is
headed *"Real screens, not a mockup."* A rendered graphic in or near that band argues
against the heading three bands above it. Asset C works only because it sits on
`/industries/real-estate`, is obviously a diagram, and is not pretending to be a
screen.

**Brief**
- Left: six overlapping spreadsheet windows, a tab per building, one cell
  highlighted. Right: a single ruled panel.
- Flat. No shadows, no gradients, no glassmorphism.
- Palette only: ink `#0a1b2e`, blueprint-deep `#0074c2`, ruling `#e3e7ec`,
  folio-raised `#f1f3f6`, white.
- 2px corners on every box. Landscape 3:2. Transparent or `#f1f3f6` background.

**Where it goes.** `public/assets/illustrations/` (not `products/` — it is not a
product shot), rendered in `components/industries/pains.tsx` above or beside the
ruled list.

---

## 3. Settled — do not reopen

These were each decided deliberately. Re-litigating them is the main way this work
gets undone.

- **No status label on Leaseting.** Not "In development", not "Live", not "Rolling
  out", not a maturity chip of any kind. `status` is optional across the solution
  surfaces and only Keep Inv sets one. The first invites a reader to discount what
  they are looking at; the second is a claim with no public way to buy it behind it.
  See the comment above `leaseting` in `content/leaseting.ts`.
- **"In development" must not appear anywhere a visitor can read it.** One exception
  exists and it is load-bearing: `leasetingKit.next` carries a **"Coming next"**
  marker on the Kit ID-reading line, because that feature is not built and an
  unmarked sentence about it would read as shipped.
- **Parking is not a Leaseting module.** It is a separate system on its own host
  (`parking.leaselinq.com`). It was removed from the module grid, from every
  page's copy and metadata, and "Parking on paper" was removed from the Real Estate
  pains list with it. Five modules, three pains. Do not pad either back to a full row.
- **The carousel keeps full-container-width slides.** It was modelled on a
  peeking-neighbours design that used *phone* art. A 16:9 desktop capture cannot give
  away 15% of its width — that is exactly the mistake that made the page look
  low-quality before. See the comment at the top of
  `components/leaseting/showcase.tsx`.
- **The screenshots are 1x and stay 1x.** They are upscaled in the full-width frame
  on a retina display. Reviewed and accepted by the product owner; it is not
  outstanding work and not a bug to file.
- **`screen-portfolio-report.png` is not rendered anywhere.** It still shows the old
  Lease Linq wordmark. It is kept in the repo in case that screen is ever retaken.
- **The Kit speech bubble in the hero is a sanctioned exception** to the
  "chat-bubble chrome" anti-reference in `DESIGN.md`. It mirrors Leaseting's own
  login screen. It does not license a second bubble anywhere.
- **Kit has two expressions on purpose** — neutral in the hero (introduction),
  smiling in the ink band (argument). Not a mistake, do not unify them.
- **The month-end billing run has no screenshot** and must not get a stand-in. The
  *claim* is fine and already appears in the hero and the Billing & collections
  module; only the picture is missing. There is a `TODO` for a fifth carousel chapter
  in `content/leaseting.ts`.

---

## 4. Rules that will bite you

The full versions live in `CLAUDE.md`, `DESIGN.md` and `PRODUCT.md`. These are the
ones most likely to be tripped by this specific work:

- **Image quality.** App screenshots use `quality={90}`; Next re-encodes to WebP at
  75 by default, which smears 1px UI strokes. Any value used in a `quality` prop must
  be listed in `images.qualities` in `next.config.ts` or the build fails.
- **The Raised-Ground Rule.** `blueprint-deep` is 4.42:1 on `folio-raised` and fails
  AA at label size. Use `blueprint-pressed` there. On ink, `blueprint` is fine
  (6.01:1). This has been corrected three times in this codebase already.
- **The Gilt Discipline Rule.** One gilt eyebrow per *page*. Both pages have already
  spent theirs — a new band's eyebrow must be blueprint, not gilt.
- **Product marks need opposite treatments.** Keep Inv's mark has a baked dark
  background and covers a `bg-ink` tile. Leaseting's was redrawn on transparency and
  is padded onto a light one. `logoGround` in `content/leaseting.ts` carries this;
  never hardcode `bg-ink` + `object-cover` for a mark.
- **The Peso Rule.** The display face has no `₱`. Figures go in Inter or Geist Mono,
  never in a `font-display` element.
- **Claims must be true and visible.** Do not describe a capability the build does
  not have, and do not put anything in `lib/schema.ts` that is not also visible on
  the page.

---

## 5. Verifying a change

```
npx eslint .      # must be clean
npm run build     # typechecks and prerenders all 28 routes
```

A dev server usually runs on `:3000` already — check before starting one, since Next
refuses a second instance.

**If you screenshot the pages to check your work**, three things will waste your time
in exactly this order:

1. `motion` reveals start at `opacity: 0` and only animate on `whileInView`. A naive
   headless screenshot captures a blank page. Scroll the whole document first, in
   steps, so every observer fires.
2. Lenis smooth-scrolling hijacks scroll position, so `scrollTo` lands somewhere
   other than where you asked. Emulate `prefers-reduced-motion: reduce` — Lenis bails
   out entirely under it.
3. `globals.css` sets `scroll-behavior: smooth` on `html`, which reduced motion does
   *not* cover. Set `document.documentElement.style.scrollBehavior = 'auto'` before
   scrolling or the shot lands mid-flight.

Note that emulating reduced motion also disables carousel autoplay, hides the
carousel's pause button, and freezes Kit's idle lean — all correct behaviour, not
bugs. To test those, run without the emulation and drive real pointer events
(a synthetic `mouseenter` will not reach React's delegated handler).

---

## 6. Known, pre-existing, deliberately untouched

- `/solutions` logs an LCP hint for `thumbnails/leaseting.png`.
- The FAQ accordion has a hydration mismatch for users with reduced motion on
  (`components/faq/accordion.tsx`, motion's `AnimatePresence` renders `height:auto`
  server-side and `opacity` client-side).
- `.impeccable/design.json` is older than `DESIGN.md`. Regenerating it with
  `/impeccable document` was declined because the file had uncommitted edits.

All three were raised and explicitly left alone. Do not "fix" them as drive-by work.

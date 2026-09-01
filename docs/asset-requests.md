# Asset requests

**Written 2026-08-26**, after the copy rewrite of `/industries/real-estate`,
`/solutions`, `/solutions/leaseting` and `/solutions/keepinv`.

Every item below is a **graphic you produce outside the repo**. Each one names why
it matters, exactly what to put on screen or in frame, the file specs, and where
it lands. Work top to bottom — they are in conversion order, not in effort order.

Tick an item off by dropping the file at the stated path and telling me. I wire it
up; nothing here needs you to touch code.

> This file absorbs the three asset asks in `docs/leaseting-asset-handoff.md`
> (they are **P4** and **P5** here). That file still holds the *decisions* behind
> the two Leaseting pages and stays useful — but for producing assets, work from
> this list so there is one queue, not two.

---

## The one-line diagnosis

**Keep Inv is the page that takes paid Facebook traffic, and it shows a logo.**

Leaseting has not launched, has no paying customers and no public price — and it
carries **seven** product screenshots. Keep Inv is live, has two paying customers
and a published price — and carries **zero**. Its hero renders
`keep-inv-mark.png`, the brand mark, in a 448px square. A cold visitor from an ad
decides in about four seconds and, in those four seconds, never sees the software.

That inversion is the most expensive graphic problem on the site, and P0–P2 exist
to correct it.

---

## Priority index

| | Asset | Page | Type |
|---|---|---|---|
| **P0** | Three Keep Inv app screenshots | `/solutions/keepinv` | Screen capture |
| **P1** | Three hardware bundle photos | `/solutions/keepinv` | Product photo |
| **P2** | Deployment photos (unblocks a parked band) | `/solutions/keepinv` | On-site photo |
| **P3** | Month-end billing run screenshot | Leaseting + Real Estate | Screen capture |
| **P4** | Risk score + natural-language filter | `/solutions/leaseting` | Screen capture |
| **P5** | "Six spreadsheets vs one system" diagram | `/industries/real-estate` | Illustration |
| **P6** | Real Leaseting card plate | `/solutions` | Canva export |

---

# P0 — Keep Inv app screenshots

Three captures. **This is the highest-value work on the list**, and it is also the
cheapest: the software is live at `app.keepinv.com`, so it is an afternoon of
screenshots, not a design job.

## Rules for all three

- **Capture at 2x.** In Chrome DevTools, toggle device toolbar → set dimensions
  **1920 × 1080** → set **DPR 2** → capture. You get a 3840 × 2160 PNG. Leaseting's
  captures are 1x and get upscaled in the page frame; do not repeat that here when
  the cost of avoiding it is one dropdown.
- **Full browser content area, no crop, no retouching.** I crop in code if needed.
- **Realistic data, no `test test` / `asdf` / `Item 1`.** Use plausible Filipino
  retail products with plausible prices. This is the difference between a
  screenshot that sells and one that reads as a demo.
- **No real customer PII.** No real phone numbers, addresses or full names of
  actual customers. Invented names are fine and preferred.
- **Light mode**, if the app has both. The page ground is near-white; a dark
  capture will fight it.
- PNG. Tell me the exact pixel dimensions of each file when you hand them over —
  I have to put real `w`/`h` in the code or the page gets a layout shift.

---

## P0-A · The POS mid-sale

**Why.** This replaces the logo in the hero. It is the first thing a visitor from
an ad will see, and it has to say "this is a real point-of-sale" before they read
a word.

**What to put on screen**

- The checkout screen, **with a sale in progress** — not an empty till.
- **4–6 line items** rung up, with a visible running total. Ordinary shop goods at
  ordinary prices: think `Lucky Me Pancit Canton · ₱18.00 · x12`, a soft drink, a
  sack of rice, a bar of soap. Mixed quantities look real; all-quantity-1 does not.
- The item search / barcode field visible.
- The payment panel visible if it fits — cash tendered and change is the moment a
  shop owner recognises.
- If there is a branch or cashier name in the chrome, set it to something neutral
  like `Main Branch` / `Cashier 1`.

**Do not** blur anything, add annotation arrows, or drop it into a laptop mockup
frame. It goes in a plain bordered box.

**Where it goes.** `public/assets/products/keepinv/screen-pos.png` → the right
column of the Keep Inv hero, replacing the mark tile.

**Note:** the brand mark does not disappear from the site — it still carries the
`/solutions` card, the nav, and the schema. It just stops being the hero.

---

## P0-B · The inventory list

**Why.** "Full inventory tracking" is a feature card with an icon. This is the
proof, and it is the screen a buyer will actually live in.

**What to put on screen**

- The stock list, **15–25 rows visible**, sorted so the screen is not uniform.
- Columns showing at minimum: item name, SKU or barcode, quantity on hand, price,
  and location or category.
- **At least two rows in a low-stock or out-of-stock state**, so whatever colour
  or badge the app uses for that is visible. A list where everything is fine
  demonstrates nothing.
- Any filter/search bar in frame.

**Where it goes.** `public/assets/products/keepinv/screen-inventory.png` → a new
captioned figure under the features grid.

---

## P0-C · An RFID sweep, mid-count

**Why.** "Audit thousands of assets in seconds" is the hook in the ad, the OG
card, the hero, and the ₱34,999 package. Nothing on the page shows it happening.
This is the claim most likely to be doubted and the one with the least evidence.

**What to put on screen**

- The audit/sweep screen **while a count is running** — a progress state, a
  climbing counter, "412 of 1,000 found", whatever the app actually shows.
- **A non-zero missing/unaccounted count visible.** A sweep that finds everything
  proves the sweep ran; a sweep that surfaces three missing items proves the sweep
  is *worth running*. That is the entire sales argument for RFID.
- If there is a timer or elapsed-seconds readout, get it in frame — it backs "in
  seconds" literally.

**Where it goes.** `public/assets/products/keepinv/screen-rfid-audit.png` → beside
the RFID feature card, or as the second half of a two-up with P0-B.

**If a live sweep is impractical to capture,** a completed-audit summary screen
showing counted / missing / elapsed time is an acceptable substitute. Say which
one you sent.

---

# P1 — Hardware bundle photos

Three photographs. The pricing band asks for **₱4,499, ₱7,999 and ₱34,999** and
shows the buyer a bulleted list for each. The gap between ₱7,999 and ₱34,999 is
the biggest decision on the page and it is being made from text alone.

## Shooting rules for all three

- **One flat-lay per bundle, shot from directly overhead.** Same height, same
  lens, same distance for all three so the row reads as one set.
- **Plain white or very light grey seamless background.** A sheet of white
  cartolina on a table works. No wood grain, no marble, no desk clutter, no
  branded backdrop.
- **Soft, even, diffuse light.** Window light on an overcast day, or a bounce.
  **No hard shadows and no direct flash** — hard shadows are the single thing that
  makes a product photo read as "cheap local shop" and this brand's anti-reference
  list names exactly that.
- **Everything in the bundle, nothing else.** If the card says thermal rolls are
  included, the rolls are in the shot. If it does not, they are not.
- Arrange **loosely, not stacked** — every item identifiable at a glance.
- Landscape **4:3**, at least **2400 × 1800**. PNG or high-quality JPG.
- Shoot all three **in one session, same setup.** Three photos taken on three
  different days under three different lights cannot be made to match afterwards.

## The three

| File | Contents in frame |
|---|---|
| `public/assets/products/keepinv/bundle-counter.png` | Thermal receipt printer, barcode reader, starter thermal rolls |
| `public/assets/products/keepinv/bundle-counter-stockroom.png` | Receipt printer, barcode reader, **label printer**, rolls for both |
| `public/assets/products/keepinv/bundle-rfid-sweep.png` | **Handheld RFID reader as the hero object, front and centre and largest**, a fan or small pile of RFID tags, receipt printer. **No label printer** — the tags replace shelf labels, and that is a selling point, not an omission |

**The RFID shot is the one that matters.** It justifies a ₱34,999 line. Give the
handheld reader the most space, the sharpest focus and the front of the frame.

**Where they go.** Into the four pricing cards. The Software License card gets no
photo — it is the "bring your own hardware" option, and an empty white square
would be the correct but useless illustration of that.

---

# P2 — Deployment photographs

**Why.** `components/keepinv/gallery.tsx` is a finished, working band that is
**parked out of the page** because its three slots are currently filled with three
copies of the logo. The band's own heading is "Not mockups. Real businesses
running their counters on Keep Inv" — so shipping it with logo placeholders would
make it false in the one place the page asks to be believed. Real photos turn it
back on.

**What to shoot.** Three, at a real client's premises — Lugaw Juan is the obvious
first ask, since Irene Caleda already gave a public testimonial and her logo is in
the trusted-by strip.

1. **The POS in use at the counter.** Staff hand on the screen or on the scanner,
   customer side visible. A person in frame is what separates this from P1.
2. **An RFID sweep in the stockroom.** Someone holding the handheld reader, shelves
   behind them.
3. **The installed kit on the counter** — printer, scanner, screen, cabled and
   running, as it actually sits.

**Shooting rules.** Available light, no flash. Landscape. Real premises, untidied
— a slightly cluttered real counter is more persuasive than a staged one. Faces
are fine **only with the person's spoken permission**; if in doubt, shoot from
behind or over the shoulder, which works just as well.

**Get permission from the client before shooting, and tell me you have it.** I
will not ship a photograph of someone's business without it.

**Where they go.** `public/assets/products/keepinv/deploy-1.png`, `-2`, `-3`, and
I re-add the gallery band between the FAQ and the CTA.

---

# P3 — The month-end billing run

**Why this is now urgent.** The rewrite made "the month-end billing run, done in
one pass" the **headline claim on two pages** — it is the Leaseting hero's one
line and the Real Estate hero's subtitle. It is the strongest, most specific thing
we say about the product, and it currently has **no picture anywhere**.

`docs/leaseting-asset-handoff.md` records that this screen is being rebuilt and
**must not get a stand-in**. That still holds. This is a request for the real
capture once the screen exists.

**What to capture.** The billing run **mid-execution or at its result** —
whichever the rebuilt screen makes available:

- The run covering **multiple units at once** — the whole point is that it is one
  pass, so a single-tenant view does not carry it.
- Meter readings, statements and payments visible as stages, if the screen shows
  stages.
- A count: "48 statements generated", "12 units pending reading". A number is what
  makes "one pass" concrete.

**Specs.** Same as P0: 1920 × 1080 at DPR 2, full window, no crop, realistic data.

**Where it goes.** `public/assets/products/leaseting/screen-billing-run.png`, as a
**fifth chapter in the screenshot carousel** on `/solutions/leaseting`. There is
already a `TODO` in `content/leaseting.ts` holding the slot.

---

# P4 — Kit's two unproven abilities

Both are shipped capabilities with no picture. Verbatim from the existing handoff,
restated here so you can work from one file.

## P4-A · Tenant profile with the risk score

**Why.** The Kit band's heading is *"A filing cabinet cannot tell you who is about
to fall behind."* The delinquency and churn score is the thing that earns that
sentence, and the copy now has a card of its own for it — "It sees trouble
coming". Neither has a picture.

**What to capture.** The tenant profile scrolled so the **risk score panel and the
billing history are both in one frame**. Use a genuinely high-risk subject:
Teodoro Alcantara is already in the sample data with ₱34,011.78 outstanding across
five unpaid bills. **A high score next to that ledger is self-evidently working; a
low score next to a clean ledger proves nothing.**

**Where it goes.** `public/assets/products/leaseting/screen-tenant-risk.png`.

## P4-B · The natural-language filter, mid-query

**Why.** It backs the second half of "It answers in plain language", and it is the
most demo-able moment in the product: a sentence goes in, a filtered list comes
out.

**What to capture.** The filter bar with a **real typed sentence visible** and the
filtered rows beneath it in the same frame.

**The query is the whole asset.** Pick something a spreadsheet genuinely cannot do
in one step — *"tenants in Mabini Court more than 30 days late"* lands. *"show all
tenants"* does not.

**Where it goes.** `public/assets/products/leaseting/screen-nl-filter.png`, as the
second half of a captioned two-up with P4-A.

---

# P5 — "Six spreadsheets vs one system" diagram

**The only designed illustration on this list.** Everything else must be a real
capture or a real photograph. This one must *not* be a capture — it is a diagram,
it is obviously a diagram, and it works precisely because it sits on the vertical
page and is not pretending to be a screen.

**Why it works here and nowhere else.** `/solutions/leaseting`'s carousel is
headed *"Real screens, not a mockup."* A rendered graphic in or near that band
argues with the heading three bands above it. On `/industries/real-estate` there
is no such heading and the pains band is currently pure type.

**Brief**

- **Left:** six overlapping spreadsheet windows, a tab per building, one cell
  highlighted. Slightly messy, slightly rotated, overlapping — the visual should
  feel like clutter without being illegible.
- **Right:** a single clean ruled panel.
- **Flat.** No shadows, no gradients, no glassmorphism, no 3D, no perspective.
- **Palette, and nothing outside it:**
  - ink `#0a1b2e`
  - blueprint-deep `#0074c2`
  - ruling `#e3e7ec`
  - folio-raised `#f1f3f6`
  - white
- **2px corner radius on every box.** Not rounded, not square.
- **Landscape 3:2.** Transparent background, or `#f1f3f6`.
- At least 2400px wide. PNG.

**No text inside the diagram**, or keep it to building names so short they read at
thumbnail size (`Bldg A`, `Bldg B`). The copy beside it does the talking, and
baked-in text cannot be edited later.

**Where it goes.** `public/assets/illustrations/spreadsheets-vs-system.png` —
`illustrations/`, not `products/`, because it is not a product shot. It renders
beside the ruled pains list on `/industries/real-estate`.

---

# P6 — The real Leaseting card plate

**Why.** `public/assets/thumbnails/leaseting.png` is a **known stand-in**: it is
`keep-inv.png` with the Leaseting mark composited into the picture frame. The
blueprint props around its edge are Keep Inv's — shelving, a barcode, a receipt
printer, an RFID reader. **None of those mean anything for a property system**, and
it is one of only two images on the entire `/solutions` page.

**What to make.** A Canva export matching the existing template exactly:

- **1619 × 971**, PNG.
- Deep navy ground `#0a1b2e`, flat — no vignette, no gradient, no lighting.
- Corner registration brackets in cyan `#009dff`.
- The Leaseting mark in a **599 × 599 black picture frame, dead centre**.
- **Change only the edge props**: swap the retail objects for property ones — a
  floor plan, a key, a door number, a lease document, a building outline. Same
  line weight, same cyan, same faint opacity as the Keep Inv plate.

`public/assets/thumbnails/README.md` has the full template spec and the background
prompt if you want to regenerate the ground rather than edit the existing plate.

**Where it goes.** Same path, same filename — `public/assets/thumbnails/leaseting.png`.
Drop it in and it ships; no code change.

---

# Two things that are not assets

Worth saying, because they would move conversion more than most of the list and
neither is a graphic:

1. **One sentence from a property client.** Richmond Square, RCDC Property
   Management or Topwin. There are three testimonials on the whole site and none
   of them are real estate, so `/industries/real-estate`'s proof band is three
   grey logos and a caption. Quote it **verbatim** — typos, capitalisation and all.
   A tidied quote reads as copy we wrote ourselves.

2. **Unit counts for those three clients.** "Richmond Square · 84 units" under each
   logo turns a decorative strip into evidence. Only if you actually know the
   numbers — `PRODUCT.md` forbids inventing them, and I will not guess.

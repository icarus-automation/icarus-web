# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Small business owners, startup founders, and corporate department heads across the Philippines — evaluating technology and automation partners. They're budget-conscious but ambitious: they've seen what enterprise software can do and want it at a price their operation can actually absorb. Non-technical, but decisive; they're comparing vendors and need to feel confident fast. Visiting from a work device, during business hours, probably mid-evaluation of multiple service providers.

## Product Purpose

Convert visitors into "Book a Free Demo" bookings. Icarus.Automation (the DTI-registered business name) provides n8n workflow automations, custom web systems, IoT + embedded solutions, and Keep Inv (a POS/inventory platform, live with paying customers) — all positioned as enterprise-grade capability at a price Philippine SMBs can actually pay. Success is a booked consultation. Secondary conversion: Keep Inv purchase interest from businesses with specific inventory or asset-tracking needs, which routes to Facebook Messenger rather than the booking calendar.

## Positioning

Two claims carry the business, confirmed 2026-08-03:

1. **Enterprise capability at a ₱1,499 entry price.** RFID asset auditing, an integrated POS, and production automations at a price point Philippine SMBs can absorb without financing. The gap between the capability and the number is the offer.
2. **Real n8n + AI automation depth.** Working AI content pipelines, lead routing, and reporting automations — not the surface-level integrations a general web shop can assemble. This is the technical claim a neighboring agency could not truthfully make.

**Not the positioning, as a company-wide claim:** "Licensed, not subscribed." Keep Inv's lifetime pricing is durable and "One payment, no subscription" stays a true, publishable fact **on Keep Inv surfaces**. But Leaseting's pricing is undecided and may end up recurring, so anti-subscription cannot carry the *business*. Use it as a Keep Inv price fact, never as an Icarus position.

**The company-wide pricing claim, confirmed 2026-08-10:** *never priced by the head.* No per-seat, per-unit, or per-property billing — what a client pays is scoped to the work, not to how big they get. This is true of every product here regardless of how any one of them settles on recurring, which is exactly why it replaced the anti-subscription claim on `/philosophy`. It is a claim about the *shape* of a price, never about a number.

## Operating Context

- **Team:** 2–5 people covering development, hardware, and client delivery. Engagement promises must stay inside what a team that size can sustain.
- **Reach:** Philippines-wide. Hardware installs are on-site; everything else is delivered remotely.
- **Primary conversion path:** "Book a Free Demo" → `/contact` → a Google Calendar appointment schedule (URL in `content/site.ts`). Every demo ends with a clear quote and no obligation.
- **Secondary path:** Keep Inv purchases and hardware-bundle enquiries route to the Facebook page's Messenger, not the calendar. Facebook is the only social channel.
- **Business email, from 2026-08-10:** `operations@icarusautomation.tech`. On the canonical origin, so the contact address and the site now match, which is worth a little on both trust and deliverability. It replaced a personal Gmail outright; that address is retired and must not reappear anywhere. The booking calendar URL is unrelated and was deliberately left alone.
- **Delivery shape:** discover (free consultation) → build (client in the loop) → launch (deploy, integrate hardware, migrate data, train staff) → support (ongoing monitoring and change requests, not a separate contract).

## Capabilities and Constraints

**Services:** workflow automation (n8n, AI content pipelines, lead routing, reports); custom web systems and internal tools with third-party integration; IoT and embedded (sensors, firmware, dashboards); business digitization (process assessment, data migration, staff training). Hardware is sourced and installed by Icarus: thermal and label printers, barcode scanners, handheld RFID readers.

**Keep Inv** — live at `app.keepinv.com` with 2 paying customers. Inventory management with integrated POS and RFID auditing. Pricing was restructured 2026-08-12 (see below). The live app is intentionally not linked publicly — prospects would land on a login screen.

Keep Inv copy is **written inline in `components/keepinv/*`**, not in a content module. `content/keepinv.ts` was deleted 2026-08-12 at the user's request: the page is edited as a page. The one thing stated twice is the price, which is also published as schema.org Offers in `lib/schema.ts`, and both files say so.

**Leaseting** (renamed from **Lease Linq**, 2026-08-10) — a second Icarus-owned SaaS product: property and lease management (property, tenants, leases, billing and collections, and the month-end billing run). **Parking is not part of it** — it is a separate system on its own host (see below), and it was removed from the marketing page's module grid and from the Real Estate pains list on 2026-08-24. Not launched: no public pricing, no live or demo URL, and every deployment is scoped to the client. Scope and build status live in `PRD.md`, which is authoritative on what is actually built. A public marketing page exists at `/solutions/leaseting` (content in `content/leaseting.ts`, wired into `content/solutions.ts` and the sitemap); it is a lead-generation surface whose only CTA is booking a demo. The page's existence is not a launch — do not assert availability, pricing, uptime, or customers.

- **Future domain: `leaseting.com`.** It does not resolve yet. Never link it, and never present it as live.
- **The mark is still the old Lease Linq "LQ" monogram**, kept by explicit decision until a new one is drawn. The initials no longer match the name; that is known and accepted, not drift.
- `parking.leaselinq.com` in `PRD.md` is a deployed host, not a brand name, and was deliberately left un-renamed. It is also the reason parking is not a Leaseting module: different system, different deployment.

**Pricing — the two products differ, and one is unsettled.**

- **Keep Inv: lifetime, published, restructured 2026-08-12.** One software price, ₱1,499, every feature included — BASIC and PRO are gone, and so is the split that forced feature lists to be written as comparisons. Three hardware bundles sit above it and **include that same license**: Counter Bundle ₱4,499 (receipt printer, barcode reader, plus starter thermal rolls), Counter & Stockroom ₱7,999 (receipt printer, barcode reader, label printer, rolls for both), RFID Sweep ₱34,999 (handheld RFID reader, 1,000 tags, receipt printer — the RFID reader also reads barcodes, so no separate barcode reader line). All one payment. Durable product truth; safe to publish and to build argument on.
  - **Barcode and RFID are two different setups and must never be blurred.** The Counter bundles are barcode: one item at a time at the register. Only RFID Sweep audits a room at once, which is what the marketing claim "thousands of assets in seconds" actually describes. RFID Sweep carries no label printer, because the tags replace shelf labels. A reader who arrives from an ad will assume RFID is in the ₱4,499 box unless the page says otherwise, so both barcode cards state "no RFID" outright and the pricing subtitle names the two paths.
  - Irene Caleda's published receipt, ₱4,850 for two branches, predates this list and comes in under it. That is early-customer pricing, not the rate card, and the quote makes no claim about list price.
- **Leaseting: undecided, and may be recurring.** No list price, no tiers, no "starting at" figure, and no subscription framing either — nothing about Leaseting's price may be published until it settles. The only path is booking a demo.

Do not average them into a single company-wide pricing story, and do not let Keep Inv's lifetime framing leak onto Leaseting surfaces. There is one paying subscription customer at Icarus, from a separate engagement — it is **not** Keep Inv and **not** Leaseting, and it is not publishable evidence for either.

**`/philosophy` — rewritten 2026-08-10, at the user's request.** It previously argued anti-subscription as a company-wide position, which had always overreached and would have gone outright false the day Leaseting priced recurring. It now argues *never priced by the head* (see Positioning): the enemy is pricing that scales with the customer's growth, not recurring billing. Keep Inv's one payment appears as the worked example, not as the claim the page rests on. The chart plots what you pay against how big you get — per-seat as a staircase, ours flat — not cost over time.

"One payment, no subscription" on Keep Inv surfaces is **not legacy at all** — it is a confirmed Keep Inv fact, safe to keep and to reuse there.

**Known placeholders in the codebase** (not product facts — never surface them as real): the `/blog` and `/success-stories` routes, which are empty `ComingSoon` stubs, and `components/keepinv/gallery.tsx`, which is parked out of the page until real deployment photographs exist.

Two long-standing placeholders were **resolved 2026-08-12**: the Keep Inv video is now the real upload (`uLoLeYwUV-w`), and the ₱4,999 "PRO + Devices" guess was replaced by the two real bundle prices, taking the `provisional` suppression machinery in `lib/schema.ts` with it.

**Technical constraints:** Next.js 16 / React 19 / Tailwind 4. `gsap` is banned from this project — animation uses `motion` (Framer Motion) plus CSS. Client logos are generated, never hand-edited (see `CLAUDE.md`).

## Brand Commitments

**Name:** Icarus.Automation. "Icarus Automation" was unavailable in DTI BNRS; the registered name includes the period and the logotype is set that way.

**Personality — Ambitious · Mythic · Trusted.** Confident and authoritative without being corporate or intimidating. The Icarus mythology is reframed: not hubris and the fall, but the audacity to rise — and the craft to sustain the flight. Tone is warm but serious; professional without being inaccessible. The emotional goal: visitors leave convinced these people are serious, know what they're doing, and will make their business better without breaking the bank.

**The Greek identity is a deliberate differentiator, not decoration.** Classical motifs are intentional marks of craft and quality, not a theme layered on.

**Typography (locked, not in scope for the rebrand):** Marcellus (display) + Inter (body) + Geist Mono (prices and technical data). Settled — the typefaces do not change. Alternatives were evaluated and rejected; do not reopen the question.

**Logo (final, shipped 2026-08-24):** a finished lockup — "iCARUS" with a candle-flame dot on the i and a wing forming the terminal S, "AUTOMATION" letterspaced beneath. Nothing is set in type beside it. The master is `app/_assets/brand-lockup-white.png` (white on transparent, not served); `npm run og` derives the two served files, `public/assets/brand/lockup-ink.png` for the navbar and `lockup-white.png` for the footer, re-inking through the existing alpha rather than filtering in CSS. The old hand-made `public/assets/brand/logo-lockup.png` was pure black, untrimmed and referenced by nothing; it was deleted in the same change rather than left to go stale. The lockup now replaces the typographic logotype in the navbar and the footer; body copy, metadata, and titles keep **Icarus.Automation** with the period (the DTI-registered name), so the wordmark and the written name intentionally differ.

**Palette (unchanged):** the existing cerulean-blueprint + gilt system in DESIGN.md stands. A rebrand to Aegean Teal `#306D7E` / Arctic Black `#2E3235` / Burlywood `#D9B88C` was scoped on 2026-08-04 and **rejected** — the current theme stays. Do not re-propose it.

**Ground (the one active visual change):** the flat `folio` page fill becomes a subtle paper-grain texture, referenced by `docs/brand/bg-reference.png` (near-white cotton/cold-press stock). This is a material change to the existing ground, not a new palette — `folio` stays the tone. Implementation must respect the Philippine mid-range-Android bandwidth constraint below: a small seamless tile or CSS-generated grain, not a full-bleed plate per section.

**Assets (reorganised 2026-08-10).** `public/assets/` holds only what a browser requests: `brand/lockup-{ink,white}.png` (generated, see `npm run og`); `illustrations/` (`hero-icarus-rising.png` and the three `services-plate-*` slices); `products/` (`keep-inv-mark.png`, `leaseting-mark.png`); and the generated `og/` and `trusted-by/`. The home process artwork is now original inline SVG in `components/home/process-diagrams.tsx`, so it ships as component code rather than four raster plates. Build-only masters and reference art moved to `app/_assets/`, which is not served — this removed ~9 MB of deploy weight that no visitor ever downloaded. Nothing is kept in both halves: anything a page renders lives under `public/assets/` and only there.

**Leaseting app screenshots and Kit art** are at `public/assets/products/leaseting/`, used as captured. Recaptured against the rebranded build on 2026-08-23, so they are no longer placeholders. They are 1x, and therefore upscaled in the page's full-width frames on a retina display — reviewed on 2026-08-24 and accepted as-is; a 2x recapture is not outstanding work. `screen-portfolio-report.png` still shows the old Lease Linq wordmark, so it is not rendered anywhere; it is kept in the repo in case that screen is ever retaken.

**Leaseting carries no status label.** Not "In development", not "Live", not a maturity chip of any kind: the first invites a reader to discount what they are looking at, and the second is a claim we cannot back without a public way to buy it. `status` is optional across the solution surfaces and only Keep Inv sets one. The screenshots and the assistant make the case instead.

Two generated documents live beside them — `doc-notice-pdf.png` and `doc-unpaid-list-xlsx.png` — real `/document` output from Kit, used as proof on both the Leaseting and Real Estate pages. Captures are shown whole; the one sanctioned crop is trailing whitespace on the notice, which is a full A4 page whose printed content stops just past halfway.

Brand references also in `docs/brand/`. **The two product marks now need opposite treatments:** Keep Inv is a raster with a baked dark background and covers an `bg-ink` tile; Leaseting was redrawn on transparency in Aug 2026 and is padded onto a light one. `logoGround` in `content/leaseting.ts` carries the fact, and every surface rendering a mark reads it rather than assuming.

**Not yet implemented** (recorded as commitments, absent from the codebase as of 2026-08-24): the paper-grain ground. The navbar lockup shipped on 2026-08-24 and is no longer outstanding.

**Anti-references:**

- **Cheap local agency** — bright primary colors, drop shadows, stock photos, loud fonts. Reads unserious and undercuts trust.
- **Corporate enterprise** — SAP / IBM formality. Intimidates the small business owner Icarus is trying to serve.
- **Trendy AI aesthetic** — purple gradients, glassmorphism, chat-bubble UI, pastel gradients. The off-the-shelf 2024–2025 startup template. *One sanctioned exception:* the Kit speech bubble in the `/solutions/leaseting` hero, which is the form Leaseting's own login screen uses to introduce Kit. See DESIGN.md.

## Evidence on Hand

**Real, as of 2026-08-03:**

- **8 projects deployed to real clients.** This is the accurate count. The previously asserted "12+" was not confirmed and must not be reused.
- **6 named clients**, logos in `public/assets/trusted-by/`: LTHMI, Rapido Motorsiklo Garage, Richmond Square, Lugaw Juan, Topwin, RCDC Property Management.
- **Keep Inv has 2 live paying customers** on `app.keepinv.com`.
- **2 client engagements in flight** — converting landing pages; one also includes Facebook post automation.

**Testimonials — three real ones exist as of 2026-08-10.** This reverses the previous "no usable testimonials" entry. All three live in `content/testimonials.ts`, quoted **verbatim**; a tidied quote reads as copy we wrote ourselves, so do not correct their grammar, capitalisation, or typos.

- **Irene Caleda, Lugaw Juan** — Keep Inv POS. Renders on `/solutions/keepinv`. Carries the strongest number on the site: **₱4,850 total for two branches**, covering one POS system and two receipt printers, hardware included. That figure is exactly what the client reported. Do **not** break it into per-item prices; we were given a total and a scope, and inventing the arithmetic between them would be publishing a price list that does not exist. No photo on file, so her client's logo stands as the attribution.
- **Justin Egonia** and **Janine Yvonne** — public Trustpilot reviews of **Usher**, the attendance and registration system we built. A separate engagement from either product, which is why they sit on the home page as evidence about Icarus rather than on a product page. Both carry their public review URL, so a reader can verify them. Avatars are the classical bust illustrations, clearly not photographs of the reviewers.

There is still **no Trustpilot brand asset in the repo**, so attribution is set in text. Do not draw or approximate their logo or star rating.

**Absences future work must not fabricate:**

- **No written case studies exist**, and `/success-stories` is still an empty stub that reflects reality rather than an oversight. The three testimonials above are the only publishable client words; everything else clients have said was verbal, and a verbal report is not a quote. Do not paraphrase one into blockquote form, and do not expand a one-line review into a case study.
- No press, awards, certifications, benchmark data, uptime figures, or named client results.
- No customer count, revenue figure, or "hours saved" statistic has been measured. Do not invent stat counters.

## Product Principles

1. **The price gap is the product.** The distance between enterprise-grade capability and a ₱1,499 entry point is the whole argument. Any decision that makes the offer feel expensive, exclusive, or out of reach attacks the business model itself.
2. **One vendor, whole system.** Software, hardware sourcing, on-site install, data migration, staff training, and ongoing support come from Icarus. Never present a partial system or push the client toward a second supplier to finish the job.
3. **Lead with what the business becomes.** Outcomes before feature lists. Every headline answers "what does the client gain?" before "what does Icarus provide?"
4. **Proof is named, never numbered.** With 8 deployments and 6 named clients, every social-proof reference must be a real, attributable engagement. Volume-signalling — stat counters, generic avatars, invented quotes — is prohibited, not merely discouraged.
5. **World-class execution, Filipino identity.** A local company competing above its weight class. International in craft, distinctly Filipino in context — never "local business website," never an imitation of a Western agency.

## Accessibility & Inclusion

WCAG 2.1 AA minimum. Philippine market users may be on mid-range Android devices with variable bandwidth; performance is a real accessibility dimension here, not a secondary concern. Reduced-motion support is already wired in `globals.css` and must be maintained across all new animations.

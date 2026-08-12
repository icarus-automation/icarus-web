# Solution card thumbnails

These are the plates on `/solutions`. One file per solution, named for its
`slug`, wired up in `content/solutions.ts` as `thumbnail`.

**The whole point is that they share a ground.** Keep Inv's mark has a slate
frame baked in, Leaseting's has a black one. Shown side by side on their own
backgrounds, the row read as two unrelated products rather than one company's
range. Compositing every mark onto the same plate is what fixes it, so a
replacement that changes the ground for one card undoes the reason these exist.

## The template

`keep-inv.png` is the reference export. Match it:

- **1619 x 971**, the ratio the card box is set to (`aspect-[1619/971]` in
  `components/solutions/solutions-index.tsx`). The card renders about 552px
  wide, so this is roughly 3x for retina.
- Deep navy ground, corner registration brackets, faint blueprint props around
  the edges.
- The mark sits in a **599 x 599 black picture frame, dead centre**. Everything
  outside it is ground.
- PNG.

The plate is now shown **whole** on the card, `object-contain` on an ink ground
with no hover zoom, so nothing is cropped and nothing needs safe margins. An
export at a slightly different size will letterbox rather than lose its corner
brackets, but keeping the ratio means it does not letterbox at all.

## Replacing one

Drop a new file in at the same filename and it ships. Nothing in the code needs
to change.

## Known stand-in

`leaseting.png` is **not** a Canva export. It is `keep-inv.png` with the
Leaseting mark composited into the picture frame, so that both cards read as one
set until the real plate exists. The blueprint props around the edge are Keep
Inv's: shelving, a barcode, a receipt printer, an RFID reader. None of them mean
anything for a property system. Replace it with a proper export whose props are
about buildings, units and leases.

If it needs rebuilding rather than replacing, that composite is a short `sharp`
script, not a checked-in tool: resize `public/assets/products/<mark>.png` to
573 x 574 with `fit: "cover"` and composite it onto the template at
`left: 524, top: 197`, which is the area inside the frame's black border.

## The background prompt

For a hand-made ground, this is the prompt the plate is imitating. Generate the
**background only**, then place the mark on it yourself:

> A flat technical background plate for a product card, 1619 x 971. Deep navy
> ground, hex `#0a1b2e`, absolutely uniform with no vignette, no gradient and no
> lighting. Over it, a precise blueprint grid of thin single-pixel cyan lines in
> `#009dff` at about 8% opacity, squares roughly 1/24 of the image width, perfectly
> straight and evenly spaced to all four edges. In each corner, one clean L-shaped
> registration bracket in the same cyan at full strength, thin stroke, inset from
> the edge by about 3% of the width. The centre must stay completely empty and
> unadorned. No text, no numbers, no logos, no icons, no drop shadows, no glow, no
> texture, no noise, no paper grain, no perspective. Flat vector look, sharp
> edges, engineering drafting sheet.

Two things that matter if you rewrite it: the centre has to stay empty, because
the mark goes there, and the ground has to stay flat. `DESIGN.md` rejects grain
and gradients on grounds outright, and a plate that carries its own lighting
will not sit next to the flat cards around it.

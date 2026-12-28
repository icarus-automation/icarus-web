import { leasetingKitPreview as preview } from "@/content/leaseting";
import { KitBubble, KitRow } from "@/components/leaseting/kit-entrance";
import { KitIdle } from "@/components/leaseting/kit-idle";
import { cn } from "@/lib/utils";

/**
 * Kit, in the first viewport. The product's one genuinely unusual idea is that
 * the system speaks first, and burying that four bands down under a feature grid
 * spends the fold on a logo tile instead.
 *
 * Built in markup rather than captured, and that is a legibility decision before
 * it is a design one: at this column width a 1920px screenshot lands around
 * 540 CSS px, and the page's whole complaint was that its screenshots looked
 * soft. This panel is type, so it is exact at any pixel ratio. The real captures
 * follow in the next band at full container width, where they can be read.
 *
 * It is labelled "Example" for the same reason the app's own login screen labels
 * it: the page's next heading is "Real screens, not a mockup", and an unlabelled
 * reconstruction sitting above that line would make it false.
 *
 * **The speech bubble is a deliberate exception to a named anti-reference.**
 * Chat-bubble chrome is one of the trendy-AI patterns the system
 * rejects. It is allowed here, once, because it is not chrome borrowed from a
 * chat product — it is the form Leaseting's own login screen uses to introduce
 * Kit, so someone who books a demo meets the same device twice. It keeps the
 * system's 2px corner rather than the reference's soft radius, and the tail is a
 * ruled corner rather than a rounded blob. It does not license a second one.
 *
 * The pointed row carries cerulean and nothing else does. That is the palette's
 * rule about colour being state, and it is also why there is no red: the app
 * flags this row in red, the site has no danger hue, and the correct translation
 * of "Kit is pointing at this" into this system is Blueprint. On this card's
 * folio-raised ground that has to be Blueprint **Pressed** — Blueprint Deep
 * measures 4.42:1 here and fails AA at label size (The Raised-Ground Rule).
 */
export function LeasetingKitPreview() {
  return (
    <div className="rounded-sm border border-ruling bg-folio-raised">
      <div className="flex items-start gap-3 border-b border-ruling p-6 sm:gap-4">
        {/* The PNG is 1536x2048 and the figure fills 95% of the height but only
            50% of the width, *centred* — so a quarter of the box is transparent
            on the left AND a quarter on the right. Pulling only the left margin
            back left a hand's width of nothing between Kit and the bubble, which
            is exactly the gap that looked wrong. Both sides come back, and the
            visible gap is then the flex `gap` alone.

            The numbers are the dead margin at each size, not round guesses:
            h-28 gives an 84px box around a 42px figure (21px a side ≈ -ml-5),
            h-40 gives 120px around 60px (30px a side ≈ -mr-7). Re-derive them if
            the art is ever recropped. */}
        <KitIdle
          src={preview.art.src}
          alt={preview.art.alt}
          width={preview.art.w}
          height={preview.art.h}
          className="-mt-1 -mr-5 -ml-5 h-28 sm:-mr-7 sm:-ml-7 sm:h-40"
        />

        {/* The origin is the tail's centre at each size, so the bubble opens
            from Kit rather than from its own middle. */}
        <KitBubble className="relative min-w-0 origin-[0_22px] rounded-sm border border-ruling bg-white px-4 py-3.5 sm:origin-[0_30px]">
          {/* The tail: a square rotated 45°, bordered on the two edges that end
              up facing left, so it reads as a continuation of the bubble's own
              rule. It is a positioned child, so its white fill paints over the
              parent's left border and opens the gap the tail needs — no second
              element, no mask.

              The two `top` values put the tail's centre on Kit's head at each
              size — the head sits about 19% down the figure, which is 20px at
              h-28 and 30px at h-40. It has to point at the face, not at the
              middle of the key, or the bubble reads as belonging to nobody. */}
          <span
            aria-hidden
            className="absolute -left-[6px] top-4 size-[11px] rotate-45 border-b border-l border-ruling bg-white sm:top-6"
          />
          <p className="text-sm font-semibold text-blueprint-deep">
            {preview.name}
          </p>
          <p className="mt-1.5 text-base leading-relaxed text-pretty text-ink-mid">
            {preview.line}
          </p>
        </KitBubble>
      </div>

      <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-1">
        <p className="text-xs font-semibold tracking-[0.25em] text-ink-mid uppercase">
          What that looks like
        </p>
        {/* Not the gilt Badge: this sits under the hero and the page spends its
            gilt on the section eyebrow further down. A ruled marker says
            "illustrative" without spending the seal on it. */}
        <span className="shrink-0 rounded-sm border border-ruling bg-white px-2 py-0.5 text-xs text-ink-mid">
          {preview.label}
        </span>
      </div>

      <ul className="divide-y divide-ruling px-6 pb-2">
        {preview.rows.map((row, i) => (
          <KitRow
            key={row.title}
            index={i}
            // Stacked on a phone. Side by side, the state marker takes ~180px
            // of a 390px screen and breaks "Rent overdue · ₱8,500" across two
            // lines mid-figure. Below the row it costs one line and reads in
            // the order the eye wants: what, where, how urgent.
            className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink">
                {row.title}
                {"amount" in row && row.amount && (
                  <>
                    {" · "}
                    {/* Geist Mono, not the display face: The Peso Rule. */}
                    <span className="font-mono text-[0.9em]">{row.amount}</span>
                  </>
                )}
              </p>
              <p className="mt-1 text-sm text-ink-mid">{row.detail}</p>
            </div>
            <span
              className={cn(
                "flex shrink-0 items-center gap-2 text-xs whitespace-nowrap sm:mt-0.5",
                row.pointed
                  ? "font-semibold text-blueprint-pressed"
                  : "text-ink-mid/70",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "size-1.5 rounded-sm",
                  row.pointed ? "bg-blueprint-pressed" : "bg-ink-mid/40",
                )}
              />
              {row.state}
            </span>
          </KitRow>
        ))}
      </ul>
    </div>
  );
}

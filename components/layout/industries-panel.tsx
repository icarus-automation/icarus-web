import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries, isLive, type Industry } from "@/content/industries";
import { site } from "@/content/site";
import { solutionsFallback } from "@/content/solutions";
import { Container } from "@/components/ui/container";

/**
 * The Industries mega-menu body. Full-bleed surface, contained content — the One
 * Container Rule, so the panel spans the viewport while its columns stay on the
 * same 1152px measure as every band below it.
 *
 * An index, not a pitch. Each entry is a name plus the symptom that trade would
 * recognise, three to a row; the name is the link, so nothing here needs a
 * per-entry call to action. Three columns is the count that still reads as a
 * finished list at two entries and absorbs ten without a redesign, which is why
 * no entry is styled as the featured one.
 *
 * No gilt in here: the hero's laurel kicker sits directly under this panel and
 * owns the one gilt element per viewport.
 */
export function IndustriesPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="border-b border-ruling bg-folio">
      <Container className="py-9 lg:py-11">
        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <li key={industry.slug}>
              {isLive(industry) ? (
                <Link
                  href={industry.href}
                  onClick={onNavigate}
                  className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blueprint-deep"
                >
                  <Name industry={industry} />
                  <Blurb industry={industry} />
                </Link>
              ) : (
                // Not a disabled link — there is no destination to disable. A
                // plain block reads as an entry you can take in and not act on,
                // which is exactly its state.
                <div className="block">
                  <Name industry={industry} />
                  <Blurb industry={industry} />
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* The visitor no vertical fits. Custom work is most of what we do, so
            this is a second path rather than an apology for a short list. */}
        <p className="mt-9 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-ruling pt-5 text-sm text-ink-mid">
          {solutionsFallback.text}
          <Link
            href={site.cta.href}
            onClick={onNavigate}
            className="group/link inline-flex items-center gap-1 font-medium whitespace-nowrap text-blueprint-deep transition-colors hover:text-blueprint-pressed"
          >
            {solutionsFallback.linkLabel}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
          </Link>
        </p>
      </Container>
    </div>
  );
}

/**
 * Title scale, at the bottom of its range — these are menu entries, and a
 * ten-entry grid set any larger stops being scannable. The arrow only exists on
 * an entry that goes somewhere.
 */
function Name({ industry }: { industry: Industry }) {
  const live = isLive(industry);
  return (
    <span
      className={`flex items-center gap-2 font-display text-lg leading-snug transition-colors duration-200 ${
        live ? "text-ink group-hover:text-blueprint-deep" : "text-ink/55"
      }`}
    >
      {industry.name}
      {live ? (
        <ArrowRight
          aria-hidden
          className="size-4 shrink-0 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
        />
      ) : (
        // Inter, not the display face: this is a Label, and it has to read as a
        // state rather than as part of the name.
        <span className="shrink-0 text-xs font-semibold tracking-[0.2em] text-ink-mid/60 uppercase">
          Soon
        </span>
      )}
    </span>
  );
}

function Blurb({ industry }: { industry: Industry }) {
  return (
    <span
      className={`mt-1.5 block text-sm leading-relaxed text-pretty ${
        isLive(industry) ? "text-ink-mid" : "text-ink-mid/65"
      }`}
    >
      {industry.panelBlurb}
    </span>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industrySolution, type LiveIndustry } from "@/content/industries";
import { Container } from "@/components/ui/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * The one band on an industry page that argues rather than recognises. It sits
 * after "what we build" because the reader has to know there is a system before
 * being told the system thinks; put it earlier and it reads as a feature for a
 * product they have not met.
 *
 * Ink, and the page's only dark band before the CTA — the proof strip in between
 * keeps the two from touching. The heading is the page's positioning line, set
 * as an h2 rather than an eyebrow: on /solutions/leaseting the same sentence
 * runs as the eyebrow over "Kit doesn't just hold your records", which is the
 * right split. The vertical page states the position; the product page shows the
 * thing that earns it.
 *
 * No gilt anywhere in here. The hero's laurel kicker is this page's one gilt
 * element (The Gilt Discipline Rule), so the accent is Blueprint, which is
 * sanctioned on ink at 6.01:1.
 *
 * The artifact is a real generated file, not an illustration of one. It is sized
 * to read as a document rather than to be read — the caption carries what is in
 * it, and the point being made is that something finished comes out at the end.
 *
 * The plate is clipped to `aspect-[6/5]`, which cuts trailing whitespace and
 * nothing else: the notice is a full A4 page whose printed content stops just
 * past halfway, and the blank remainder is 200px of white doing nothing beside a
 * list. A margin of empty page still shows under the last line, so it reads as a
 * page rather than a truncated image.
 */
export function IndustryIntelligence({
  intelligence,
}: {
  intelligence: LiveIndustry["page"]["intelligence"];
}) {
  const { artifact } = intelligence;

  return (
    <section className="bg-ink py-20 text-white sm:py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <Reveal>
              {/* Blueprint, not gilt: the hero's laurel kicker is this page's one
                  gilt element (The Gilt Discipline Rule). Same treatment the Kit
                  band on /solutions/leaseting uses for the same sentence. */}
              <p className="text-xs font-semibold tracking-[0.25em] text-blueprint uppercase">
                {intelligence.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-balance sm:text-4xl md:text-[2.75rem]">
                {intelligence.title}{" "}
                <span className="text-blueprint">{intelligence.accent}</span>
              </h2>
              {intelligence.subtitle && (
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-white/70">
                  {intelligence.subtitle}
                </p>
              )}
            </Reveal>

            {/* A ruled list, not cards. Cards mean "capability we sell"
                everywhere else on this page, and these three are one argument
                in three steps rather than three things to choose between. */}
            <Stagger
              as="ul"
              delay={0.1}
              className="mt-10 divide-y divide-white/12 border-y border-white/12"
            >
              {intelligence.items.map((item) => (
                <StaggerItem as="li" key={item.title} className="py-5">
                  <h3 className="text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-base leading-relaxed text-pretty text-white/70">
                    {item.description}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.15}>
              <Link
                href={industrySolution.href}
                className="group mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-blueprint transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blueprint"
              >
                {intelligence.cta}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <figure>
              <div className="aspect-[6/5] overflow-hidden rounded-sm border border-white/12 bg-white">
                <Image
                  src={artifact.src}
                  alt={artifact.alt}
                  width={artifact.w}
                  height={artifact.h}
                  quality={90}
                  sizes="(min-width: 1024px) 420px, 92vw"
                  className="size-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 text-sm leading-relaxed text-pretty text-white/60">
                {artifact.caption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

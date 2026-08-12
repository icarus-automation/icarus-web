import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { industrySolution, type LiveIndustry } from "@/content/industries";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Laurel } from "@/components/greek/laurel";
import { Reveal } from "@/components/motion/reveal";

/**
 * Industry page opener. Type-only, no illustration: the home hero already owns
 * the Icarus plate and the sun-rays, and repeating either here would spend the
 * brand's loudest gesture on a page whose job is recognition, not arrival.
 *
 * The laurel kicker is this page's one gilt element. Nothing below it is gilt.
 */
export function IndustryHero({ page }: { page: LiveIndustry["page"] }) {
  return (
    <section className="marble pt-28 pb-16 sm:pt-32 sm:pb-20">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-gilt-deep uppercase">
            <Laurel className="h-8 w-5" />
            {page.kicker}
            <Laurel className="h-8 w-5" flip />
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] text-balance text-ink sm:text-5xl md:text-6xl">
            {page.title}{" "}
            <span className="text-blueprint-deep">{page.accent}</span>
          </h1>
        </Reveal>

        <Reveal delay={0.1} className="max-w-xl">
          <p className="mt-6 text-lg leading-relaxed text-pretty text-ink-mid">
            {page.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href={site.cta.href} size="lg">
              {site.cta.label}
              <ArrowRight className="size-4" />
            </Button>
            <Button href={industrySolution.href} variant="secondary" size="lg">
              See {industrySolution.name}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

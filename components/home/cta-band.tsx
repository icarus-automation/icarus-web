import { ArrowRight, Check } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SunRays } from "@/components/greek/sun-rays";
import { Reveal } from "@/components/motion/reveal";

/**
 * `reassurance` is optional and the home page does not pass it. It exists for
 * pages whose only conversion is a sales call, where the last thing between a
 * reader and the button is not another benefit but an unanswered worry — price
 * shape, migration effort, how long it takes. Answered here rather than in a
 * band of its own, because it is only worth reading at the moment of deciding.
 *
 * Every line must be a fact we publish elsewhere. A row of vague comfort under a
 * CTA reads as a disclaimer and costs more trust than it buys.
 */
export function CtaBand({
  title = "Ready to reach higher?",
  subtitle = "Book a free demo and we'll show you exactly what we can automate, build, or connect for your business. No obligation.",
  reassurance,
}: {
  title?: string;
  subtitle?: string;
  reassurance?: readonly string[];
}) {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      <SunRays
        className="pointer-events-none absolute -top-1/2 left-1/2 size-[52rem] -translate-x-1/2 opacity-60"
        rays={48}
      />
      <Container className="relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-display text-3xl leading-tight text-balance sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            {subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href={site.cta.href} variant="inverse" size="lg">
              {site.cta.label}
              <ArrowRight className="size-4" />
            </Button>
            <Button
              href={site.facebook}
              variant="ghost"
              size="lg"
              className="text-white/80 hover:text-white"
            >
              Or message us on Facebook
            </Button>
          </div>

          {reassurance && (
            <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-white/60">
              {reassurance.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check
                    aria-hidden
                    className="size-4 shrink-0 text-blueprint"
                    strokeWidth={2.5}
                  />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </Reveal>
      </Container>
    </section>
  );
}

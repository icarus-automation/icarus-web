import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { FacebookIcon } from "@/components/icons/facebook";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs } from "@/lib/schema";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Book a Free Demo",
  description:
    "Book a free 30-minute demo with Icarus.Automation in Tagalog or English, no obligation. Automation, custom systems, IoT, and POS & inventory for Philippine businesses.",
  alternates: { canonical: "/contact" },
  openGraph: pageOpenGraph({
    title: "Thirty minutes. No obligation.",
    description:
      "Book a free demo in Tagalog or English. We map what to automate and send a clear quote.",
    url: "/contact",
  }),
};

/**
 * Three, and every one of them is somewhere you can actually reach us. There is
 * deliberately no office-hours or showroom row: we have neither to publish, and
 * a contact list is the last place to pad.
 *
 * The longest value is the email, and it is the one that has to fit. In a 304px
 * column it clears the row on one line, and `break-words` is the floor for the
 * narrow phones where it would not.
 */
const channels = [
  {
    icon: Phone,
    // Also published as `telephone` in the ProfessionalService schema. Google
    // wants the number it reads in structured data to be visible on the page.
    label: "Call or text",
    value: site.phoneDisplay,
    href: `tel:${site.phone}`,
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    value: "Icarus.Automation",
    href: site.facebook,
  },
];

export default function ContactPage() {
  return (
    <section className="marble pt-28 pb-20 sm:pt-36 sm:pb-28">
      <JsonLd data={breadcrumbs([{ name: "Book a Free Demo", path: "/contact" }])} />
      <Container>
        <SectionHeading
          title="Book your free demo"
          subtitle="Pick a time that works for you. 30 minutes, no obligation, Tagalog or English."
        />
      </Container>

      {/* Ways to reach us beside the calendar rather than stacked under it. The
          embed used to run the full container at 1100px tall, which pushed every
          other way of contacting us below the fold on the one page whose whole
          job is being contactable. */}
      <Container className="mt-12 sm:mt-14">
        <div className="grid gap-10 lg:grid-cols-[19rem_1fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.25em] text-ink-mid uppercase">
                Prefer to reach out directly?
              </p>
            </Reveal>
            <Stagger as="ul" className="mt-6 space-y-5">
              {channels.map((channel) => (
                <StaggerItem as="li" key={channel.label}>
                  <a
                    href={channel.href}
                    className="group flex items-start gap-3.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blueprint-deep"
                    {...(channel.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-blueprint-tint text-blueprint-deep">
                      <channel.icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-[0.25em] text-ink-mid uppercase">
                        {channel.label}
                      </span>
                      <span className="mt-1 block text-sm break-words text-ink transition-colors group-hover:text-blueprint-deep">
                        {channel.value}
                      </span>
                    </span>
                  </a>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.2}>
              <p className="mt-7 border-t border-ruling pt-6 text-sm leading-relaxed text-pretty text-ink-mid">
                All three reach us, and we reply within one business day.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            {/*
             * The embed is a fixed 1200px tall and cannot be measured from here,
             * so this wrapper is the thing that scrolls: it clips the iframe to a
             * readable height and takes the scrollbar itself. `overflow-x-hidden`
             * pins it to one axis, which is the difference between a calendar you
             * scroll and a calendar you can knock sideways on a trackpad.
             *
             * `data-lenis-prevent` matters. Lenis drives the page's scroll and
             * would otherwise swallow the wheel event over this box and carry on
             * scrolling the page behind it; the attribute is how Lenis is told to
             * leave a nested scroller alone.
             */}
            <div
              data-lenis-prevent
              className="h-[540px] overflow-x-hidden overflow-y-auto rounded-sm border border-ruling bg-white sm:h-[640px]"
            >
              <iframe
                src={site.bookingUrl}
                title="Book a free demo with Icarus.Automation"
                className="block h-300 w-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

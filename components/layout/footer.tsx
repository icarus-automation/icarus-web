import Image from "next/image";
import Link from "next/link";
import { FileCheck, Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon } from "@/components/icons/facebook";
import { nav, site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Meander } from "@/components/greek/meander";

/**
 * The Explore column is exactly `nav` and nothing else. Leaseting and Keep Inv
 * used to be appended by hand underneath it, which put the two products on the
 * same list as the five sections and made the column read as seven peers. They
 * are reachable from /solutions, which is the first row.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      {/* The footer's single gilt moment (Gilt Discipline Rule) */}
      <Meander className="text-gilt/70" />

      {/* Watermark. "Icarus" alone, not the registered name — this is the
          wordmark used as a ground, and a period mid-word at this scale reads as
          a blemish. Full-bleed and bottom-anchored so it runs off both edges and
          clips on the footer's own edge, which is what keeps it reading as a
          watermark rather than as a headline nobody centred.

          Set in caps because Marcellus is an inscription face and a Roman
          inscription is capitals — and because a cap band is one even mass at
          this scale, where "Icarus" leaves a tall I over a low run of x-height
          letters and reads as a word somebody forgot to finish.

          4% white lands at ~#17273a. Measured, not guessed: the footer's
          dimmest text is white/60, which still clears 6.6:1 against that, so
          nothing above it loses AA. Do not raise the opacity without
          re-measuring — this ground sits under every line in the footer. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-[0.3em] text-center font-display text-[clamp(5rem,17vw,15rem)] leading-none tracking-[0.12em] whitespace-nowrap text-white/[0.045] uppercase select-none"
      >
        Icarus
      </span>

      <Container className="relative py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label={`${site.name}, home`} className="inline-flex">
              <Image
                src="/assets/brand/lockup-white.png"
                alt=""
                width={649}
                height={240}
                sizes="140px"
                className="h-11 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Automation, custom systems, IoT, and affordable POS &amp;
              inventory for Philippine businesses.
            </p>
            {/* Locality is named rather than just "the Philippines" so the
                visible text matches the PostalAddress in the schema graph. */}
            <p className="mt-3 flex items-center gap-2 text-sm text-white/60">
              <MapPin className="size-4 text-blueprint" />
              Based in {site.city}, {site.location}. We work nationwide.
            </p>
            <a
              href="/BNRS_Certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              <FileCheck className="size-4 text-blueprint" />
              DTI-registered business. View the certificate.
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold tracking-[0.25em] text-white/60 uppercase">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-white/60 uppercase">
              Get in touch
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Mail className="size-4 text-blueprint" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <Phone className="size-4 text-blueprint" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <FacebookIcon className="size-4 text-blueprint" />
                  Icarus.Automation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-xs font-semibold tracking-[0.25em] text-white/60 uppercase">
            Reach higher.
          </p>
        </div>
      </Container>
    </footer>
  );
}

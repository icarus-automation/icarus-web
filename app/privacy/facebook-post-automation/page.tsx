import type { Metadata } from "next";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { Laurel } from "@/components/greek/laurel";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs } from "@/lib/schema";
import { pageOpenGraph } from "@/lib/seo";

const PATH = "/privacy/facebook-post-automation";
const APP_NAME = "Post Automation with N8N";
const EFFECTIVE_DATE = "August 12, 2026";

export const metadata: Metadata = {
  title: `Privacy Policy: ${APP_NAME}`,
  description:
    "How Icarus.Automation accesses, uses, and protects Facebook Page data for Post Automation with N8N, our internal Page publishing automation.",
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph({
    title: `Privacy Policy: ${APP_NAME}`,
    description:
      "How we access, use, and protect Facebook Page data for our Page publishing automation.",
    url: PATH,
  }),
};

const link = "font-semibold text-blueprint-deep transition-colors hover:text-blueprint-pressed";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="font-display text-2xl text-ink sm:text-[1.75rem]">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-pretty text-ink-mid">
        {children}
      </div>
    </section>
  );
}

export default function FacebookPostAutomationPrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbs([{ name: `Privacy Policy: ${APP_NAME}`, path: PATH }])}
      />

      <section className="marble pt-28 pb-14 text-center sm:pt-36 sm:pb-18">
        <Container>
          <Reveal className="mx-auto max-w-2xl">
            <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.25em] text-gilt-deep uppercase">
              <Laurel className="h-8 w-5" />
              Legal
              <Laurel className="h-8 w-5" flip />
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight text-balance text-ink sm:text-5xl">
              Privacy Policy for {APP_NAME}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-pretty text-ink-mid">
              How {site.name} accesses, uses, and protects Facebook Page data for
              this automation.
            </p>
            <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-ink-mid uppercase">
              Effective date: {EFFECTIVE_DATE}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-ruling py-20 sm:py-28">
        <Container className="max-w-3xl">
          <p className="text-base leading-relaxed text-pretty text-ink-mid">
            {site.name} operates {APP_NAME}, an internal automation tool used to
            create, schedule, and publish content to authorized Facebook Pages.
          </p>

          <Section title="Information We Access">
            <p>
              When a Facebook Page administrator authorizes the application, we
              may access information permitted by Meta, including:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>The administrator’s basic public profile information</li>
              <li>Facebook Pages managed by the administrator</li>
              <li>Facebook Page names and IDs</li>
              <li>Page access permissions and assigned tasks</li>
              <li>Public Page content and engagement information</li>
              <li>Page access tokens required to publish authorized content</li>
            </ul>
            <p>
              The application only accesses information necessary to connect to
              and manage authorized Facebook Pages.
            </p>
          </Section>

          <Section title="How We Use Information">
            <p>We use the information to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Identify the authorized Facebook Page</li>
              <li>Create and publish scheduled Page posts</li>
              <li>Upload images and other approved media</li>
              <li>Confirm that publishing operations were completed</li>
              <li>Diagnose failed posts and maintain the automation</li>
            </ul>
            <p>We do not use the information to publish to personal Facebook profiles.</p>
          </Section>

          <Section title="Storage and Security">
            <p>
              Authorization credentials and access tokens are stored securely
              within the automation platform and are used only to perform
              authorized Facebook Page operations.
            </p>
            <p>
              Operational records may be retained when necessary for
              troubleshooting, security, and service maintenance. Access is
              limited to authorized personnel.
            </p>
          </Section>

          <Section title="Information Sharing">
            <p>We do not sell Facebook or personal information.</p>
            <p>
              Information may be processed by service providers used to operate
              and host the automation. These providers are only used as
              necessary to deliver and maintain the service.
            </p>
            <p>
              We may also disclose information when required by law or
              necessary to protect the security and integrity of the service.
            </p>
          </Section>

          <Section title="Data Retention">
            <p>
              Information is retained only while it is necessary to operate the
              automation, maintain security, resolve technical issues, or
              comply with applicable obligations.
            </p>
            <p>
              Authorization can be revoked at any time through Facebook’s
              Business Integrations settings.
            </p>
          </Section>

          <Section title="Data Deletion">
            <p>
              To request deletion of information associated with the
              application, email:
            </p>
            <p>
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </p>
            <p>
              Include the name of the Facebook Page connected to the
              application and state that the request concerns {APP_NAME}.
            </p>
            <p>
              After verifying the request, we will remove applicable
              information that is no longer required for security, legal, or
              operational purposes.
            </p>
            <p>Users may also remove the application through their Facebook account:</p>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Open Facebook Settings and Privacy.</li>
              <li>Select Settings.</li>
              <li>Open Business Integrations.</li>
              <li>Find {APP_NAME}.</li>
              <li>Select Remove.</li>
            </ol>
            <p>
              Removing the integration revokes the application’s access to the
              connected Facebook Pages.
            </p>
          </Section>

          <Section title="Changes to This Policy">
            <p>
              We may update this policy when the application, its data
              practices, or applicable requirements change. The latest version
              will be published on this page with an updated effective date.
            </p>
          </Section>

          <Section title="Contact">
            <p>For questions or data-related requests, contact:</p>
            <p>
              <span className="block font-semibold text-ink">{site.name}</span>
              <span className="block">
                Email:{" "}
                <a href={`mailto:${site.email}`} className={link}>
                  {site.email}
                </a>
              </span>
              <span className="block">
                Website:{" "}
                <a href={site.url} className={link}>
                  {site.domain}
                </a>
              </span>
            </p>
          </Section>
        </Container>
      </section>
    </>
  );
}

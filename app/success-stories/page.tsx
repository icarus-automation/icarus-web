import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/coming-soon";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs } from "@/lib/schema";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "What we have built for Philippine businesses. We are writing the first stories now.",
  alternates: { canonical: "/success-stories" },
  openGraph: pageOpenGraph({
    title: "What we built with clients",
    description:
      "We are writing these up now. The first stories will be here soon.",
    url: "/success-stories",
  }),
};

export default function SuccessStoriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbs([{ name: "Success Stories", path: "/success-stories" }])}
      />
      <ComingSoon
        eyebrow="Success stories"
        title="What we built with clients"
        subtitle="We are writing these up now. The first stories will be here soon."
      />
    </>
  );
}

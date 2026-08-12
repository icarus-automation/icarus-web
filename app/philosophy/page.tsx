import type { Metadata } from "next";
import { Manifesto } from "@/components/philosophy/manifesto";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs } from "@/lib/schema";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our Philosophy: Never Priced By The Head",
  description:
    "You shouldn't pay more for your software just because your business got bigger. Why Icarus.Automation never prices per seat, per unit, or per property.",
  alternates: { canonical: "/philosophy" },
  openGraph: pageOpenGraph({
    title: "Grow. The bill stays put.",
    description:
      "Per seat, per unit, per property. You get charged for exactly the growth you bought the software to get. We don't price that way.",
    url: "/philosophy",
  }),
};

export default function PhilosophyPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Our Philosophy", path: "/philosophy" }])} />
      <Manifesto />
    </>
  );
}

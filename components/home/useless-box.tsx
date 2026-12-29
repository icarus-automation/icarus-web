"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "motion/react";
import { Container } from "@/components/ui/container";

// The Rive runtime is over a megabyte of WebAssembly, so nothing of it is in the
// page's own bundle. It is requested once the divider is about to be scrolled to.
const UselessBoxStage = dynamic(
  () => import("./useless-box-stage").then((mod) => mod.UselessBoxStage),
  { ssr: false },
);

/**
 * A divider with a joke in it: flip the switch, and the machine flips it back.
 * The row holds its height before the runtime arrives, so nothing below it moves.
 *
 * The top of the artboard is empty until the lid swings up, so it shares the
 * padding of the section above. Stacked, the two left a hole twice the size of
 * any other gap on the page.
 */
export function UselessBox() {
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { once: true, margin: "300px 0px" });

  return (
    <section
      ref={ref}
      aria-label="The Automation Useless Box"
      className="-mt-16 sm:-mt-20"
    >
      <Container className="h-[41vw] max-h-40 sm:h-56 sm:max-h-none">
        {near && <UselessBoxStage />}
      </Container>
    </section>
  );
}

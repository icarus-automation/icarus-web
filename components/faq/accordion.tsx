"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Plus } from "lucide-react";

type Faq = { question: string; answer: string };

/**
 * FAQ accordion. Several can stay open, so a visitor can line up a few answers.
 * `hiddenUntilFound` keeps closed answers in the HTML, where crawlers and the
 * browser's find-in-page can reach them.
 */
export function FaqAccordion({ items }: { items: readonly Faq[] }) {
  return (
    <Accordion.Root
      multiple
      hiddenUntilFound
      defaultValue={[0]}
      className="divide-y divide-ruling overflow-hidden rounded-sm border border-ruling bg-folio-raised"
    >
      {items.map((faq, i) => (
        <Accordion.Item key={faq.question} value={i}>
          <Accordion.Header render={<h2 />}>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-folio focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blueprint-deep">
              <span className="text-lg font-medium text-ink">{faq.question}</span>
              <Plus
                aria-hidden
                className="size-5 shrink-0 text-blueprint-deep transition-transform duration-300 ease-out group-data-[panel-open]:rotate-45"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-[320ms] ease-[cubic-bezier(0.21,0.47,0.32,0.98)] data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[starting-style]:h-0 data-[starting-style]:opacity-0">
            <p className="max-w-[68ch] px-6 pb-5 text-base leading-relaxed text-pretty text-ink-mid">
              {faq.answer}
            </p>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

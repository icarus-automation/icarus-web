"use client";

import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

const settle = { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] } as const;

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { ...settle, delay },
  }),
};

/** No `delay` here, not even 0. An item's own delay replaces the one its
 *  Stagger hands it, and the whole group lands at once. */
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: settle },
};

/**
 * Entrance for a block the reader scrolls to. Not for the top of a page: it is
 * served at opacity 0 and stays invisible until the JavaScript arrives, which on
 * a slow phone held the headline back by more than three seconds.
 */

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "span";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={cn(className)}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      custom={delay}
    >
      {children}
    </Tag>
  );
}

export function Stagger({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  /** Lead-in before the first child fires, for rows that trail a heading. */
  delay?: number;
  as?: "div" | "ul" | "ol";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = motion[as];
  return (
    <Tag className={cn(className)} variants={itemVariants}>
      {children}
    </Tag>
  );
}

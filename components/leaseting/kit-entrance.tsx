"use client";

import { motion } from "motion/react";

/**
 * Kit speaks, then shows what it found. Both parts take their cue from the
 * `Reveal` the panel already sits in, so they carry only their own delays: the
 * bubble as the panel settles, then the rows one after another.
 */
export function KitBubble({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, scale: 0.97 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.25, delay: 0.45, ease: [0.23, 1, 0.32, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function KitRow({
  children,
  className,
  index,
}: {
  children: React.ReactNode;
  className?: string;
  index: number;
}) {
  return (
    <motion.li
      className={className}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.2, delay: 0.7 + index * 0.06, ease: "easeOut" },
        },
      }}
    >
      {children}
    </motion.li>
  );
}

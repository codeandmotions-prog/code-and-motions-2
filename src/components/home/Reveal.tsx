"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";

/**
 * Small scroll-reveal helpers. They exist so the homepage sections can stay
 * server components: the (large) content data they read is rendered on the
 * server and never shipped to the browser, and only these few lines of motion
 * code run on the client. Motion is switched off for visitors who ask their
 * system for reduced motion.
 */
const easeOut = [0.22, 1, 0.36, 1] as const;

const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easeOut } },
};

type Tag = "div" | "ul" | "li" | "p" | "h2" | "span" | "article";

type Props = {
  as?: Tag;
  className?: string;
  id?: string;
  children: ReactNode;
};

/** Reveals its Item children one after another when scrolled into view. */
export function RevealGroup({ as = "div", className, id, children }: Props) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <MotionConfig reducedMotion="user">
      <Comp
        id={id}
        className={className}
        variants={group}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      >
        {children}
      </Comp>
    </MotionConfig>
  );
}

/** One revealed child; must sit inside a RevealGroup. */
export function RevealItem({ as = "div", className, id, children }: Props) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp id={id} className={className} variants={item}>
      {children}
    </Comp>
  );
}

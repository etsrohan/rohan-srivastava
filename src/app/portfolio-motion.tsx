"use client";

import { LazyMotion, MotionConfig, m } from "framer-motion";
import type { ComponentProps, ReactNode } from "react";

const loadFeatures = () => import("framer-motion").then(({ domAnimation }) => domAnimation);
const feedback = { duration: 0.16, ease: "easeOut" } as const;

export function PortfolioMotion({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>{children}</LazyMotion>
    </MotionConfig>
  );
}

export function ActionLink(props: Pick<ComponentProps<"a">, "href" | "className" | "children" | "download" | "target" | "rel">) {
  return <m.a {...props} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={feedback} />;
}

export function VideoPlayButton(props: Pick<ComponentProps<"button">, "children" | "className" | "aria-label" | "onClick">) {
  return <m.button {...props} type="button" whileHover="hover" whileFocus="hover" whileTap="press" />;
}

export function PlayGlyph() {
  return (
    <m.span
      className="play-glyph"
      aria-hidden="true"
      variants={{ hover: { scale: 1.08 }, press: { scale: 0.94 } }}
      transition={feedback}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
    </m.span>
  );
}

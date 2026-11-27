"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type Direction = "left" | "right" | "up" | "down";

const offsets: Record<Direction, { x?: number; y?: number }> = {
  left: { x: -32 },
  right: { x: 32 },
  up: { y: 28 },
  down: { y: -28 },
};

interface RevealProps {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  margin?: "-80px" | "-100px";
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.65,
  className,
  margin = "-80px",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin });
  const reduceMotion = useReducedMotion();
  const offset = offsets[direction];

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : { opacity: 0, ...offset }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: reduceMotion ? 0 : duration, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
}

export function WordReveal({ children, className, delay = 0 }: TextRevealProps) {
  const words = children.split(" ");
  const reduceMotion = useReducedMotion();
  return (
    <span className={className} aria-label={children}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            initial={reduceMotion ? false : { opacity: 0, y: "100%" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : delay + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </span>
  );
}

export function CharacterReveal({ children, className, delay = 0 }: TextRevealProps) {
  const characters = Array.from(children);
  const reduceMotion = useReducedMotion();
  return (
    <span className={className} aria-label={children}>
      {characters.map((character, index) => (
        <span key={`${character}-${index}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            initial={reduceMotion ? false : { opacity: 0, y: "100%" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : delay + index * 0.025, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            {character === " " ? "\u00a0" : character}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function MaskReveal({ children, className, delay = 0 }: TextRevealProps) {
  const reduceMotion = useReducedMotion();
  return (
    <span className={`block overflow-hidden ${className ?? ""}`} aria-label={children}>
      <motion.span
        initial={reduceMotion ? false : { opacity: 0, y: "100%" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

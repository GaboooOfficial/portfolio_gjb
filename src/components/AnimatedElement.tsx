import { motion, type HTMLMotionProps } from "motion/react";

type Direction = "left" | "right" | "top" | "bottom" | "none";
type Tag = "div" | "span" | "p" | "h1" | "h2" | "h3" | "li";

type Props = HTMLMotionProps<"div"> & {
  as?: Tag;
  delay?: number;
  duration?: number;
  fadeDirection?: Direction;
  offsetPx?: number;
  blur?: boolean;
};

const offset = (dir: Direction, px: number) =>
  dir === "left"
    ? { x: -px }
    : dir === "right"
      ? { x: px }
      : dir === "top"
        ? { y: -px }
        : dir === "bottom"
          ? { y: px }
          : {};

export const EASE = [0.2, 0.65, 0.3, 0.9] as const;

/** Fades (and optionally slides/unblurs) its children in once they scroll into view. */
export function AnimatedElement({
  as = "div",
  delay = 0,
  duration = 0.5,
  fadeDirection = "bottom",
  offsetPx = 24,
  blur = false,
  ...rest
}: Props) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      initial={{
        opacity: 0,
        ...offset(fadeDirection, offsetPx),
        ...(blur && { filter: "blur(6px)" }),
      }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    />
  );
}

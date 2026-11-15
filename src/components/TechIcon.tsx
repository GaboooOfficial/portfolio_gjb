import clsx from "clsx";
import type { Tech } from "../data/skills";

/** Logo for a tech, or its initials when no SVG has been added yet. */
export function TechIcon({ tech, className }: { tech: Tech; className?: string }) {
  if (tech.icon) {
    return (
      <img
        src={tech.icon}
        alt=""
        loading="lazy"
        draggable={false}
        className={clsx("object-contain", className)}
      />
    );
  }
  const initials = tech.name
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className={clsx(
        "flex items-center justify-center rounded-md bg-slate-100 text-[0.65rem] font-semibold text-slate-500",
        className,
      )}
    >
      {initials}
    </span>
  );
}

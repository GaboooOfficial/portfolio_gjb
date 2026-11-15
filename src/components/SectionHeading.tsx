import { AnimatedElement } from "./AnimatedElement";

/** Two-tone heading: dark first line, muted second line. */
export function SectionHeading({
  top,
  bottom,
  eyebrow,
}: {
  top: string;
  bottom: string;
  eyebrow?: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      {eyebrow && (
        <AnimatedElement
          as="span"
          fadeDirection="left"
          className="text-xs font-medium tracking-widest text-slate-500 uppercase"
        >
          {eyebrow}
        </AnimatedElement>
      )}
      <h2 className="text-4xl leading-none font-medium tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
        <AnimatedElement
          as="span"
          fadeDirection="left"
          offsetPx={20}
          className="inline-block"
        >
          {top}
        </AnimatedElement>
        <br />
        <AnimatedElement
          as="span"
          fadeDirection="left"
          offsetPx={20}
          delay={0.15}
          className="inline-block text-slate-500"
        >
          {bottom}
        </AnimatedElement>
      </h2>
    </div>
  );
}

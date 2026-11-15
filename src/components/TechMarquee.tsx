import { techStack as items } from "../data/skills";
import { TechIcon } from "./TechIcon";

/** Infinite scrolling strip of tech names (list duplicated so the loop is seamless). */
export function TechMarquee() {
  return (
    <div className="relative mx-auto w-full max-w-6xl overflow-hidden border-y border-gray-200 py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <ul className="flex w-max animate-marquee gap-10 pr-10 hover:[animation-play-state:paused]">
        {[...items, ...items].map((item, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-10 text-lg font-medium tracking-tight text-slate-400"
          >
            <span className="flex items-center gap-2.5">
              <TechIcon tech={item} className="h-6 w-6 opacity-70 grayscale" />
              {item.name}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gray-200" />
          </li>
        ))}
      </ul>
    </div>
  );
}

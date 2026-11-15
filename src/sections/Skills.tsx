import { motion, type Variants } from "motion/react";
import type { ComponentType, SVGProps } from "react";
import { techStack } from "../data/skills";
import { SectionHeading } from "../components/SectionHeading";
import { TechIcon } from "../components/TechIcon";
import { LayersIcon } from "../components/Icons";

type Service = {
  name: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

// Add more services here
const services: Service[] = [{ name: "Full Stack Development", Icon: LayersIcon }];

const grid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};
const tile: Variants = {
  hidden: { opacity: 0, x: -30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 120, damping: 14 },
  },
};
const serviceList: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } },
};
const serviceItem: Variants = {
  hidden: { opacity: 0, scale: 0.5, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 100, damping: 10 },
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="section scroll-mt-20 md:flex-row md:items-center md:justify-between"
    >
      {/* LEFT — heading + tech stack */}
      <div className="flex flex-col gap-16 md:flex-[2_0_0px]">
        <SectionHeading eyebrow="Skills" top="Engineering" bottom="Toolkit" />

        <div>
          <p className="mb-10 text-base tracking-tight text-slate-700">
            My tech stack
          </p>
          <motion.ul
            variants={grid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            className="flex flex-wrap gap-5"
          >
            {techStack.map((tech) => (
              <motion.li key={tech.name} variants={tile}>
                {/* button so the tooltip also works on tap / keyboard focus */}
                <button
                  type="button"
                  aria-label={tech.name}
                  className="group relative block focus:outline-none"
                >
                  <span className="button-shadow flex h-16 w-16 items-center justify-center rounded-2xl border border-gray-200 bg-white group-hover:translate-y-0.5 group-hover:shadow-none group-focus-visible:ring-2 group-focus-visible:ring-slate-900">
                    <TechIcon tech={tech} className="h-9 w-9 grayscale" />
                  </span>
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 translate-y-1 rounded-full bg-black px-2.5 py-1 text-xs font-medium whitespace-nowrap text-white opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100">
                    {tech.name}
                  </span>
                </button>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* RIGHT — services */}
      <motion.ul
        variants={serviceList}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }}
        className="flex flex-col gap-8 md:flex-[1_0_0px]"
      >
        {services.map(({ name, Icon }) => (
          <motion.li
            key={name}
            variants={serviceItem}
            className="flex items-center gap-3"
          >
            <span className="button-shadow flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-white">
              <Icon />
            </span>
            <span className="text-sm font-medium tracking-tight text-slate-900">
              {name}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

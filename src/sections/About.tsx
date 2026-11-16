import { motion, type Variants } from 'motion/react'
import { AnimatedElement } from '../components/AnimatedElement'
import { SectionHeading } from '../components/SectionHeading'
import { EducationTimeline } from '../components/EducationTimeline'

const focus = [
  { title: 'Frontend Development', text: 'Responsive, accessible interfaces with React and TypeScript.' },
  { title: 'Backend & Systems', text: 'Scalable APIs, database design, and server logic with C# .NET, PHP, and Node.js.' },
  { title: 'Performance & Craft', text: 'Clean layouts, lean bundles, and fast-loading web applications.' },
]

const list: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }
const item: Variants = {
  hidden: { opacity: 0, x: -40, filter: 'blur(4px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.5 } },
}

export function About() {
  return (
    <section id="about" className="section scroll-mt-20">
      <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
      <div className="flex flex-col gap-8 md:max-w-md">
        <SectionHeading eyebrow="About" top="A bit" bottom="about me" />
        {/* */}
        <AnimatedElement as="p" delay={0.2} className="text-base leading-relaxed text-slate-700 md:text-lg">
          Consider me to be a motivated and industrious individual.
                    I am understanding and open-minded to any circumstances.
                    I urge you to delve into the blend of creativity and skill that characterises my professional
                    experience through this collection of my work.
                    I put a lot of effort into improving my knowledge, thoughts, and skill.
        </AnimatedElement>
      </div>

      <motion.ul
        variants={list}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="flex flex-col gap-4 md:max-w-md md:flex-1"
      >
        {focus.map((f, i) => (
          <motion.li key={f.title} variants={item} className="custom-shadow flex gap-4 rounded-2xl border border-gray-200 bg-white p-5">
            <span className="button-shadow flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-sm font-medium text-white">
              0{i + 1}
            </span>
            <div>
              <h3 className="font-medium tracking-tight text-slate-900">{f.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{f.text}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
      </div>

      <EducationTimeline />
    </section>
  )
}

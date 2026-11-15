import { motion, type Variants } from 'motion/react'
import clsx from 'clsx'
import { education } from '../data/education'
import { EASE } from './AnimatedElement'
import { ArrowUpRight } from './Icons'

const list: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } }
const entry: Variants = {
  hidden: { opacity: 0, x: -30, filter: 'blur(4px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: EASE } },
}

export function EducationTimeline() {
  return (
    <div className="flex flex-col gap-10">
      <h3 className="text-sm font-medium tracking-widest text-slate-500 uppercase">Education</h3>

      <motion.ol
        variants={list}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative flex flex-col gap-6 pl-8 md:pl-10"
      >
        {/* timeline rail — draws downward when it scrolls into view */}
        <motion.span
          aria-hidden
          variants={{ hidden: { scaleY: 0 }, visible: { scaleY: 1, transition: { duration: 1.2, ease: EASE } } }}
          className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gray-200 md:left-[11px]"
        />

        {education.map((e) => (
          <motion.li key={e.years} variants={entry} className="relative">
            {/* dot */}
            <span
              aria-hidden
              className={clsx(
                'absolute top-6 -left-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white md:-left-10 md:h-6 md:w-6',
                e.current ? 'bg-black' : 'bg-gray-200',
              )}
            >
              {e.current && <span className="absolute inset-0 animate-ping rounded-full bg-black/40" />}
            </span>

            <div className="custom-shadow flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 transition-transform duration-300 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:p-6">
              <div className="flex flex-col gap-1">
                <h4 className="text-lg leading-snug font-medium tracking-tight text-slate-900">{e.title}</h4>
                {e.link ? (
                  <a
                    href={e.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1 self-start text-sm text-slate-600 hover:text-slate-900"
                  >
                    <span className="underline-hover">{e.school}</span>
                    <ArrowUpRight
                      width={13}
                      height={13}
                      className="transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </a>
                ) : (
                  <p className="text-sm text-slate-600">{e.school}</p>
                )}
              </div>
              <span
                className={clsx(
                  'self-start rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap sm:self-center',
                  e.current ? 'bubble-hover active bg-black text-white' : 'border border-gray-200 text-slate-600',
                )}
              >
                {e.years}
                {e.current && ' · Current'}
              </span>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  )
}

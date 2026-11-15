import { motion, type Variants } from 'motion/react'
import { AnimatedElement, EASE } from '../components/AnimatedElement'
import { GithubIcon } from '../components/Icons'
import { site } from '../data/site'
import profile from '../assets/profile.png'

const cta: Variants = {
  initial: { opacity: 0, filter: 'blur(5px)', scale: 0.8 },
  animate: { opacity: 1, filter: 'blur(0px)', scale: 1, transition: { delay: 0.7 } },
  hover: { y: 3, boxShadow: 'none', transition: { duration: 0.2 } },
}

// "+ GitHub" badge that springs out next to the avatar on hover
const badge: Variants = {
  initial: { opacity: 0, x: -10, width: 0 },
  animate: { opacity: 0, x: -10, width: 0 },
  hover: { opacity: 1, x: 0, width: 45, transition: { type: 'spring', stiffness: 300, damping: 20, opacity: { delay: 0.1 } } },
}

export function Hero() {
  return (
    <section id="home" className="relative mx-auto w-full max-w-6xl px-5 pt-32 pb-16 md:px-11 md:pt-40 md:pb-24">
      {/* soft background glow */}
      <div className="pointer-events-none absolute inset-y-0 left-1/3 -z-10 hidden w-full bg-radial from-indigo-100 via-transparent to-transparent blur-3xl md:block" />

      <div className="flex flex-col items-center gap-14 md:flex-row md:items-center md:justify-between">
        {/* LEFT */}
        <div className="flex max-w-xl flex-col gap-8">
          <AnimatedElement
            as="span"
            delay={0.6}
            fadeDirection="none"
            className="inline-flex items-center gap-2 self-start rounded-full border border-gray-100 bg-white px-3 py-2 text-xs font-medium text-slate-900 shadow-lg"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {site.location}
          </AnimatedElement>

          <h1 className="text-5xl leading-[1] font-medium tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            <AnimatedElement as="span" fadeDirection="left" offsetPx={20} className="inline-block">
              {site.firstName}
            </AnimatedElement>
            <br />
            <AnimatedElement as="span" fadeDirection="left" offsetPx={20} delay={0.3} className="inline-block text-slate-500">
              {site.role}
            </AnimatedElement>
          </h1>

          <AnimatedElement as="p" delay={0.6} fadeDirection="none" className="max-w-sm text-base leading-snug tracking-tight text-slate-700 md:text-lg">
            <strong className="font-semibold text-slate-900">{site.tagline}</strong> I design and code clean, responsive interfaces with React,
            TypeScript and Tailwind.
          </AnimatedElement>

          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              initial="initial"
              animate="animate"
              whileHover="hover"
              variants={cta}
              className="bubble-hover active items-center gap-2 bg-black px-3 py-2.5 text-base font-medium tracking-tight text-white shadow-xl shadow-black/20"
            >
              <span className="noise pointer-events-none absolute inset-0.5 -z-10 rounded-full opacity-10" />
              <span className="flex items-center gap-1">
                <img src={profile} alt="" className="h-7 w-7 rounded-full bg-white object-cover object-top ring-2 ring-white/75" />
                <motion.span variants={badge} className="hidden items-center gap-1 overflow-hidden md:flex">
                  <span className="text-xl leading-none">+</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-black ring-1 ring-black/50">
                    <GithubIcon width={16} height={16} />
                  </span>
                </motion.span>
              </span>
              See my GitHub
            </motion.a>

            <AnimatedElement as="span" delay={0.8} fadeDirection="none">
              <a href="#contact" className="bubble-hover border border-gray-200 bg-white px-4 py-2.5 font-medium tracking-tight text-slate-900">
                Get in touch
              </a>
            </AnimatedElement>
          </div>
        </div>

        {/* RIGHT — portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -6, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, rotate: 3, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          whileHover={{ rotate: 0, scale: 1.02 }}
          className="relative w-64 shrink-0 sm:w-72 lg:w-80"
        >
          {/* animated gradient halo */}
          <div
            aria-hidden
            className="absolute -inset-3 -z-10 rounded-[2.25rem] opacity-60 blur-2xl"
            style={{ backgroundImage: 'var(--gradient)', backgroundSize: '300% 300%', animation: 'gradient-shift 8s ease infinite' }}
          />
          <div className="custom-shadow overflow-hidden rounded-[2rem] border border-gray-200 bg-white p-2">
            <img src={profile} alt={`Portrait of ${site.name}`} className="aspect-square w-full rounded-[1.6rem] object-cover object-top" />
          </div>
          <span className="button-shadow absolute -bottom-4 -left-4 rounded-full border border-gray-100 bg-white px-3 py-1.5 text-xs font-medium text-slate-900">
            👋 Hi, I&apos;m {site.firstName}
          </span>
        </motion.div>
      </div>
    </section>
  )
}

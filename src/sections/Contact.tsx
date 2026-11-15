import { motion, type Variants } from 'motion/react'
import type { ComponentType, SVGProps } from 'react'
import { site } from '../data/site'
import { SectionHeading } from '../components/SectionHeading'
import { AnimatedElement } from '../components/AnimatedElement'
import { ArrowUpRight, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from '../components/Icons'

type Channel = { label: string; value: string; href: string; Icon: ComponentType<SVGProps<SVGSVGElement>>; external?: boolean }

const channels: Channel[] = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, Icon: MailIcon },
  { label: 'Phone', value: site.phoneDisplay, href: `tel:${site.phone}`, Icon: PhoneIcon },
  { label: 'GitHub', value: 'GaboooOfficial', href: site.github, Icon: GithubIcon, external: true },
  { label: 'LinkedIn', value: 'gabrieljaybobis', href: site.linkedin, Icon: LinkedinIcon, external: true },
]

const list: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }
const item: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5 } },
}

export function Contact() {
  return (
    <section id="contact" className="section scroll-mt-20">
      <div className="flex flex-col gap-6">
        <SectionHeading eyebrow="Contact" top="Let's build" bottom="something together" />
        <AnimatedElement as="p" delay={0.2} className="max-w-md text-base text-slate-700 md:text-lg">
          Open to freelance work, internships and full-time roles. The fastest way to reach me is email.
        </AnimatedElement>
      </div>

      <motion.ul
        variants={list}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid gap-4 sm:grid-cols-2"
      >
        {channels.map(({ label, value, href, Icon, external }) => (
          <motion.li key={label} variants={item}>
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="group custom-shadow flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-slate-300"
            >
              <span className="button-shadow flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-white">
                <Icon />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs tracking-widest text-slate-500 uppercase">{label}</span>
                <span className="block truncate font-medium tracking-tight text-slate-900">{value}</span>
              </span>
              <ArrowUpRight className="shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900" />
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}

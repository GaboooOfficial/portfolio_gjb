import { motion } from 'motion/react'
import { projects } from '../data/projects'
import { SectionHeading } from '../components/SectionHeading'
import { ArrowUpRight, GithubIcon } from '../components/Icons'
import { EASE } from '../components/AnimatedElement'

// Each card gets a slice of the signature gradient
const accents = [
  'linear-gradient(135deg, #ee7752, #e73c7e)',
  'linear-gradient(135deg, #23a6d5, #23d5ab)',
  'linear-gradient(135deg, #e73c7e, #23a6d5)',
  'linear-gradient(135deg, #23d5ab, #ee7752)',
]

export function Projects() {
  return (
    <section id="projects" className="section scroll-mt-20">
      <SectionHeading eyebrow="Projects" top="Selected" bottom="Work" />

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.12, ease: EASE }}
            className="group custom-shadow flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white p-2 transition-transform duration-300 hover:-translate-y-1"
          >
            {/* Preview area — screenshot when the project has one, gradient otherwise */}
            <div className="relative flex aspect-[16/10] items-end overflow-hidden rounded-[1.25rem] p-5" style={{ backgroundImage: accents[i % accents.length] }}>
              {project.image ? (
                <>
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="absolute inset-x-0 top-0 max-h-full w-full origin-top object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </>
              ) : (
                <div className="noise pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay" />
              )}
              <span className="relative text-3xl font-semibold leading-tight tracking-tighter text-white/90 drop-shadow-sm transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105 sm:text-4xl">
                {project.title}
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-4 p-4">
              <p className="text-sm leading-relaxed text-slate-700">{project.description}</p>
              <ul className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-full border border-gray-200 px-2.5 py-1 text-xs text-slate-600">
                    {t}
                  </li>
                ))}
              </ul>
              {(project.liveUrl || project.repoUrl || project.status) && (
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="bubble-hover active items-center gap-1.5 bg-black px-3.5 py-2 text-sm font-medium text-white">
                      Live <ArrowUpRight width={14} height={14} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="bubble-hover items-center gap-1.5 border border-gray-200 px-3.5 py-2 text-sm font-medium text-slate-900">
                      <GithubIcon width={14} height={14} /> Code
                    </a>
                  )}
                  {!project.liveUrl && project.status && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      {project.status}
                    </span>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

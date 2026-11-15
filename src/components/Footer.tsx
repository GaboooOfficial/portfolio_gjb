import { site } from "../data/site";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";
import { FitText } from "./FitText";

const socials = [
  { href: site.github, label: "GitHub", Icon: GithubIcon },
  { href: site.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: `mailto:${site.email}`, label: "Email", Icon: MailIcon },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gray-200">
      {/* info row */}
      <div className="mx-auto flex w-full max-w-6xl flex-col-reverse items-start justify-between gap-6 px-5 pt-12 text-sm text-slate-500 sm:flex-row sm:items-center md:px-11">
        <p>
          Based in <span className="font-medium text-slate-900">{site.location}</span>
          <span className="mx-2 text-gray-200">/</span>© {new Date().getFullYear()}{" "}
          {site.name}
        </p>
        <ul className="flex gap-2">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-slate-700 transition hover:-translate-y-0.5 hover:bg-black hover:text-white"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* giant name — spans exactly between the frame lines, bottom cropped */}
      <div className="px-3.5 pt-6 md:px-5 lg:px-8" aria-hidden>
        <div className="mx-auto max-w-6xl">
          <FitText className="text-gradient -mb-[0.2em] leading-[0.95] font-semibold tracking-tighter select-none">
            {`${site.firstName} Bobis`}
          </FitText>
        </div>
      </div>
      <span className="sr-only">{site.name}</span>
    </footer>
  );
}

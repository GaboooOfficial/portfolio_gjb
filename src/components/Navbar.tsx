import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Transition } from "motion/react";
import clsx from "clsx";
import { site } from "../data/site";
import profile from "../assets/profile.png";
import { useCollapsedOnScroll, useMediaQuery } from "../hooks/useNavState";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const spring: Transition = { type: "spring", stiffness: 380, damping: 32 };
const fadeIn = {
  initial: { opacity: 0, filter: "blur(4px)", scale: 0.9 },
  animate: { opacity: 1, filter: "blur(0px)", scale: 1, transition: { delay: 0.08 } },
  exit: { opacity: 0, filter: "blur(4px)", scale: 0.9, transition: { duration: 0.12 } },
};

export function Navbar() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const collapsed = useCollapsedOnScroll();
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false); // mobile dropdown

  // close the mobile menu once the user starts scrolling away
  useEffect(() => {
    if (collapsed) setOpen(false);
  }, [collapsed]);

  const expanded = isDesktop && (!collapsed || hovered);
  const showDots = !isDesktop || !expanded;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <motion.nav
        layout
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...spring, opacity: { duration: 0.4 } }}
        style={{ borderRadius: 24 }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovered(false);
        }}
        className={clsx(
          "custom-shadow pointer-events-auto overflow-hidden border border-gray-200/70 bg-white/85 p-2 backdrop-blur-md",
          open && "w-full max-w-xs",
        )}
      >
        <motion.div layout="position" className="flex items-center gap-2">
          {/* brand — always visible */}
          <motion.a
            layout="position"
            href="#home"
            className="flex shrink-0 items-center gap-2 rounded-full py-1 pr-2 pl-1 font-medium tracking-tight whitespace-nowrap text-slate-900"
          >
            <img
              src={profile}
              alt=""
              className="h-8 w-8 rounded-full bg-slate-100 object-cover object-top ring-1 ring-gray-200"
            />
            {site.firstName}
          </motion.a>

          <AnimatePresence mode="popLayout" initial={false}>
            {expanded ? (
              <motion.div
                key="links"
                {...fadeIn}
                className="flex items-center gap-2 pl-6"
              >
                <ul className="flex items-center gap-1 text-sm text-slate-700">
                  {links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        className="bubble-hover px-3 py-1.5 hover:text-slate-900"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:${site.email}`}
                  className="bubble-hover active button-shadow ml-4 bg-black px-4 py-2 text-sm font-medium whitespace-nowrap text-white"
                >
                  Let&apos;s talk
                </a>
              </motion.div>
            ) : (
              showDots && (
                <motion.button
                  key="dots"
                  {...fadeIn}
                  type="button"
                  aria-label={open ? "Close menu" : "Open menu"}
                  aria-expanded={isDesktop ? expanded : open}
                  onClick={() =>
                    isDesktop ? setHovered(true) : setOpen((o) => !o)
                  }
                  className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-gray-100"
                >
                  <DotsIcon open={open} />
                </motion.button>
              )
            )}
          </AnimatePresence>
        </motion.div>

        {/* mobile dropdown */}
        <AnimatePresence>
          {open && !isDesktop && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-2.5 text-lg font-medium tracking-tight text-slate-900"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <li className="px-1 pt-2 pb-1">
                <a
                  href={`mailto:${site.email}`}
                  className="bubble-hover active button-shadow w-full justify-center bg-black px-4 py-2.5 text-sm font-medium text-white"
                >
                  Let&apos;s talk
                </a>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}

/** Three grey dots that morph into an ✕ when `open`. */
function DotsIcon({ open }: { open: boolean }) {
  const base = "absolute rounded-full transition-all duration-300";
  const dot = "h-1.5 w-1.5 bg-gray-500";
  const bar = "h-0.5 w-5 bg-slate-900";
  return (
    <span className="relative flex h-4 w-5 items-center justify-center">
      <span className={clsx(base, open ? `${bar} rotate-45` : `${dot} -translate-x-2`)} />
      <span className={clsx(base, dot, open && "scale-0 opacity-0")} />
      <span className={clsx(base, open ? `${bar} -rotate-45` : `${dot} translate-x-2`)} />
    </span>
  );
}

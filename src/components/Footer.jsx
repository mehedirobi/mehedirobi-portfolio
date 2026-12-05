
import { useCallback, useEffect, useState } from "react";

import {
  AnimatePresence,
  MotionConfig,
  m,
  useReducedMotion,
} from "framer-motion";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import {
  FiArrowUp,
  FiArrowUpRight,
  FiCode,
  FiMail,
  FiMapPin,
} from "react-icons/fi";

// Configuration
const HEADER_OFFSET = 84;
const BACK_TO_TOP_THRESHOLD = 500;

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = [
  {
    label: "GitHub",
    description: "Explore my projects",
    href: "https://github.com/mehedirobi",
    icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    description: "Connect professionally",
    href: "https://www.linkedin.com/in/mehedirobii/",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "Email",
    description: "Get in touch",
    href: "mailto:mehedirobidev@gmail.com",
    icon: FiMail,
    external: false,
  },
];

const EASE = [0.22, 1, 0.36, 1];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950";

// Animation Variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE,
    },
  },
};

// Scroll Helper
function useSectionScroll() {
  const shouldReduceMotion = useReducedMotion();

  return useCallback(
    (event, id) => {
      const behavior = shouldReduceMotion ? "auto" : "smooth";

      if (id === "home") {
        event?.preventDefault();

        window.scrollTo({
          top: 0,
          behavior,
        });

        return;
      }

      const section = document.getElementById(id);

      // Keep native anchor behavior if the section is unavailable.
      if (!section) return;

      event?.preventDefault();

      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: Math.max(0, sectionTop - HEADER_OFFSET),
        behavior,
      });
    },
    [shouldReduceMotion],
  );
}

// Section Label
function SectionLabel({ children }) {
  return (
    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted sm:text-[11px]">
      {children}
    </p>
  );
}

// Brand
function Brand({ onNavigate }) {
  return (
    <div className="flex flex-col items-center text-center md:items-start md:text-left">
      <a
        href="#home"
        onClick={(event) => onNavigate(event, "home")}
        aria-label="Mehedi Robi - Back to home"
        className={`group inline-flex items-center gap-3 rounded-xl ${FOCUS_RING}`}
      >
        <span
          aria-hidden="true"
          className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-accent/20 bg-accent/10 font-mono text-xs font-bold tracking-tight text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/15 group-hover:shadow-[0_0_24px_rgba(59,130,246,0.14)] motion-reduce:transition-none"
        >
          <span
        className="
          grid h-10 w-10 shrink-0
          place-items-center rounded-xl
          border border-blue-400/20
          bg-gradient-to-br
          from-blue-500 via-blue-600 to-indigo-600
          text-xs font-extrabold tracking-wider text-white
          shadow-lg shadow-blue-500/20
          transition-all duration-300
          group-hover:scale-105
          group-hover:shadow-blue-500/40
        "
      >
        MR
      </span>
        </span>

        <span className="text-lg font-bold tracking-tight text-strong">
          Mehedi <span className="text-accent">Robi</span>
        </span>
      </a>

      <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
        Aspiring Software Engineer focused on building clean,
        responsive, and user-friendly web applications.
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted md:justify-start">
        <span className="inline-flex items-center gap-1.5">
          <FiMapPin
            aria-hidden="true"
            className="h-3.5 w-3.5 text-accent"
          />
          Dhaka, Bangladesh
        </span>

        <span
          aria-hidden="true"
          className="hidden h-1 w-1 rounded-full bg-muted/50 sm:block"
        />

        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
          />
          Open to opportunities
        </span>
      </div>
    </div>
  );
}

// Navigation
function FooterNav({ onNavigate }) {
  return (
    <nav
      aria-label="Footer navigation"
      className="flex flex-col items-center md:items-start"
    >
      <SectionLabel>Explore</SectionLabel>

      <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 md:grid-cols-2 md:gap-x-10">
        {NAV_LINKS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(event) => onNavigate(event, id)}
              className={`group inline-flex items-center gap-2 rounded-sm py-1 text-sm text-muted transition-colors duration-300 hover:text-accent ${FOCUS_RING}`}
            >
              <span
                aria-hidden="true"
                className="h-1 w-1 shrink-0 rounded-full bg-muted/50 transition-all duration-300 group-hover:scale-125 group-hover:bg-accent"
              />

              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Social Links
function SocialLinks() {
  return (
    <div className="flex flex-col items-center md:items-start">
      <SectionLabel>Connect</SectionLabel>

      <ul className="mt-5 flex flex-col gap-3">
        {SOCIALS.map(
          ({ label, description, href, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={
                  external
                    ? `${label} profile, opens in a new tab`
                    : "Send me an email"
                }
                className={`group inline-flex items-center gap-3 rounded-xl py-1.5 text-left ${FOCUS_RING}`}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-default bg-canvas text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/30 group-hover:bg-accent/10 group-hover:text-accent motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
                  />
                </span>

                <span className="min-w-0">
                  <span className="block text-sm font-medium text-primary transition-colors duration-300 group-hover:text-accent">
                    {label}
                  </span>

                  <span className="mt-0.5 block text-xs text-muted">
                    {description}
                  </span>
                </span>

                {external && (
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="ml-1 h-3.5 w-3.5 shrink-0 text-muted/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none"
                  />
                )}
              </a>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}

// Contact CTA
function ContactCTA({ onNavigate }) {
  return (
    <div className="flex flex-col items-center text-center md:items-start md:text-left">
      <SectionLabel>Have an idea?</SectionLabel>

      <h3 className="mt-4 max-w-xs text-lg font-semibold leading-snug tracking-tight text-strong">
        Let's build something meaningful together.
      </h3>

      <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
        Have a project, collaboration, or opportunity in mind?
        I'd be happy to hear from you.
      </p>

      <a
        href="#contact"
        onClick={(event) => onNavigate(event, "contact")}
        className={`group mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-accent/25 bg-accent/10 px-4 py-2.5 text-sm font-semibold text-accent transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/15 hover:shadow-[0_10px_24px_-12px_rgba(59,130,246,0.4)] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS_RING}`}
      >
        Let's Connect

        <FiArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      </a>
    </div>
  );
}

// Back To Top
function BackToTop({ onNavigate }) {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateVisibility = () => {
      const shouldShow = window.scrollY > BACK_TO_TOP_THRESHOLD;

      setVisible((current) =>
        current === shouldShow ? current : shouldShow,
      );
    };

    updateVisibility();

    window.addEventListener("scroll", updateVisibility, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 14, scale: 0.9 }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 10, scale: 0.94 }
          }
          transition={{
            duration: shouldReduceMotion ? 0.15 : 0.3,
            ease: EASE,
          }}
          onClick={(event) => onNavigate(event, "home")}
          aria-label="Back to top"
          title="Back to top"
          className={`group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-50 grid h-11 w-11 place-items-center rounded-xl border border-default bg-surface/95 text-primary shadow-lg shadow-black/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-accent/10 hover:text-accent hover:shadow-[0_10px_25px_-12px_rgba(59,130,246,0.4)] active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:right-6 ${FOCUS_RING}`}
        >
          <FiArrowUp
            aria-hidden="true"
            className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />
        </m.button>
      )}
    </AnimatePresence>
  );
}

// Footer Bottom
function FooterBottom() {
  const year = new Date().getFullYear();

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-default pt-6 text-center sm:flex-row sm:text-left">
      <p className="text-xs leading-6 text-muted">
        &copy; {year}{" "}
        <span className="font-medium text-primary">Mehedi Robi</span>.
        All rights reserved.
      </p>

      <p className="inline-flex items-center gap-2 font-mono text-[10px] tracking-wide text-muted sm:text-xs">
        <FiCode
          aria-hidden="true"
          className="h-3.5 w-3.5 text-accent"
        />
        Designed & developed with React
      </p>
    </div>
  );
}

// Main Footer
export default function Footer() {
  const scrollToSection = useSectionScroll();
  const shouldReduceMotion = useReducedMotion();

  const sectionVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      }
    : fadeUp;

  return (
    <MotionConfig reducedMotion="user">
      <BackToTop onNavigate={scrollToSection} />

      <footer className="relative isolate overflow-hidden border-t border-default bg-surface">
        {/* Top Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
        />

        {/* Subtle Background Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/[0.035] blur-3xl"
        />

        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mx-auto max-w-7xl px-5 pb-7 pt-12 sm:px-6 sm:pb-8 sm:pt-14 lg:px-8"
        >
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-[1.25fr_0.8fr_0.9fr_1fr] lg:gap-10">
            <m.div
              variants={sectionVariants}
              className="sm:col-span-2 lg:col-span-1"
            >
              <Brand onNavigate={scrollToSection} />
            </m.div>

            <m.div
              variants={sectionVariants}
              className="flex justify-center sm:justify-start"
            >
              <FooterNav onNavigate={scrollToSection} />
            </m.div>

            <m.div
              variants={sectionVariants}
              className="flex justify-center sm:justify-start"
            >
              <SocialLinks />
            </m.div>

            <m.div
              variants={sectionVariants}
              className="flex justify-center sm:col-span-2 sm:justify-start lg:col-span-1"
            >
              <ContactCTA onNavigate={scrollToSection} />
            </m.div>
          </div>

          {/* Footer Bottom */}
          <m.div
            variants={sectionVariants}
            className="mt-11 sm:mt-12"
          >
            <FooterBottom />
          </m.div>
        </m.div>
      </footer>
    </MotionConfig>
  );
}

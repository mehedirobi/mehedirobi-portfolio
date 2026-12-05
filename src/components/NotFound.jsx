
import { useEffect, useRef, useState } from "react";
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
} from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCode,
  FiHome,
} from "react-icons/fi";

// --------------------------------------------------
// Configuration
// --------------------------------------------------

const HOME_PATH = "/";
const MAX_PATH_LENGTH = 48;

const QUICK_LINKS = [
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

// --------------------------------------------------
// Styles
// --------------------------------------------------

const GLASS =
  "border border-white/[0.08] bg-[#101827]/80 backdrop-blur-xl";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-blue-500 focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-[#080d18]";

const BUTTON_BASE =
  "group relative inline-flex h-12 w-full items-center justify-center gap-2.5 " +
  "overflow-hidden rounded-full px-6 text-sm font-semibold sm:w-auto " +
  "transition-all duration-300 ease-out " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] " +
  "motion-reduce:transform-none motion-reduce:transition-none " +
  FOCUS_RING;

const BUTTON_PRIMARY =
  `${BUTTON_BASE} border border-blue-400/20 ` +
  "bg-blue-600 text-white " +
  "shadow-[0_6px_24px_rgba(37,99,235,0.22)] " +
  "hover:border-blue-300/40 hover:bg-blue-500 " +
  "hover:shadow-[0_10px_30px_rgba(37,99,235,0.3)]";

const BUTTON_SECONDARY =
  `${BUTTON_BASE} ${GLASS} text-slate-300 ` +
  "shadow-[0_6px_24px_rgba(0,0,0,0.15)] " +
  "hover:border-white/15 hover:bg-white/[0.06] hover:text-white";

// --------------------------------------------------
// Animation
// --------------------------------------------------

const EASE = [0.22, 1, 0.36, 1];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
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

const digitVariants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 0.12 + index * 0.1,
      ease: EASE,
    },
  }),
};

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function getRequestedPath() {
  if (typeof window === "undefined") return "/";

  const pathname = window.location.pathname;

  return pathname.length > MAX_PATH_LENGTH
    ? `${pathname.slice(0, MAX_PATH_LENGTH)}…`
    : pathname;
}

function hasSameOriginHistory() {
  if (typeof window === "undefined") return false;

  if (window.history.length <= 1 || !document.referrer) {
    return false;
  }

  try {
    return (
      new URL(document.referrer).origin === window.location.origin
    );
  } catch {
    return false;
  }
}

// --------------------------------------------------
// Browser Illustration
// --------------------------------------------------

function ErrorIllustration({ path }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[430px]"
    >
      {/* Background glow */}
      <div className="absolute -inset-8 -z-10 rounded-full bg-blue-600/[0.12] blur-[70px]" />
      <div className="absolute -inset-4 -z-10 rounded-full bg-indigo-500/[0.08] blur-[55px]" />

      <m.div
        animate={{ y: [0, -7, 0] }}
        transition={{
          duration: 6,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0d1421]/95 text-left shadow-[0_24px_80px_rgba(0,0,0,0.4)]"
      >
        {/* Browser header */}
        <div className="flex items-center gap-3 border-b border-white/[0.07] bg-white/[0.025] px-4 py-3">
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-center">
            <div className="flex w-full max-w-[230px] items-center justify-center gap-2 rounded-lg border border-white/[0.07] bg-black/20 px-3 py-1.5">
              <FiCode className="h-3 w-3 shrink-0 text-blue-400" />

              <span className="truncate font-mono text-[10px] text-slate-400 sm:text-[11px]">
                {path}
              </span>
            </div>
          </div>

          <span className="w-[38px] shrink-0" />
        </div>

        {/* Browser content */}
        <div className="px-5 pb-7 pt-7 sm:px-8 sm:pb-9 sm:pt-8">
          {/* Terminal label */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                Request Status
              </span>
            </div>

            <span className="rounded-md border border-red-400/15 bg-red-400/[0.07] px-2 py-1 font-mono text-[9px] text-red-400">
              FAILED
            </span>
          </div>

          {/* 404 digits */}
          <div className="flex items-center justify-center gap-1 font-mono text-[88px] font-bold leading-none tracking-[-0.09em] sm:text-[112px]">
            {["4", "0", "4"].map((digit, index) => (
              <m.span
                key={`${digit}-${index}`}
                custom={index}
                variants={digitVariants}
                className="bg-gradient-to-b from-blue-300 via-blue-500 to-indigo-600 bg-clip-text text-transparent"
              >
                {digit}
              </m.span>
            ))}
          </div>

          {/* Terminal response */}
          <div className="mt-6 space-y-2 rounded-xl border border-white/[0.06] bg-black/20 p-4 font-mono text-[11px] leading-6 sm:text-xs">
            <p className="break-all text-slate-500">
              <span className="mr-2 text-blue-400">$</span>
              GET {path}
            </p>

            <p className="flex items-center gap-2 text-red-400">
              <span className="text-red-400/60">!</span>
              404 Not Found
            </p>

            <p className="text-slate-500">
              The requested resource could not be located.
            </p>
          </div>
        </div>

        {/* Bottom status bar */}
        <div className="flex items-center justify-between border-t border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
          <span className="font-mono text-[9px] text-slate-600">
            HTTP / 1.1
          </span>

          <span className="font-mono text-[9px] text-slate-500">
            STATUS: 404
          </span>
        </div>
      </m.div>
    </div>
  );
}

// --------------------------------------------------
// Main Component
// --------------------------------------------------

export default function NotFound() {
  const headingRef = useRef(null);
  const [path] = useState(getRequestedPath);

  // Update document title
  useEffect(() => {
    const previousTitle = document.title;

    document.title = "404 — Page Not Found | Mehedi Robi";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  // Accessibility: focus the page heading
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  // Navigate back safely
  const handleGoBack = () => {
    if (hasSameOriginHistory()) {
      window.history.back();
      return;
    }

    window.location.assign(HOME_PATH);
  };

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-[#080d18] px-4 py-14 text-white selection:bg-blue-500/30 sm:px-6 sm:py-16">

          {/* Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            {/* Blue ambient glow */}
            <div className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-blue-600/[0.10] blur-[120px] sm:h-[520px] sm:w-[520px]" />

            <div className="absolute -bottom-48 -left-40 h-[420px] w-[420px] rounded-full bg-indigo-600/[0.09] blur-[120px] sm:h-[520px] sm:w-[520px]" />

            {/* Subtle developer grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.035)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]" />

            {/* Top gradient */}
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#080d18] to-transparent" />
          </div>

          {/* Main content */}
          <m.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto w-full max-w-2xl text-center"
          >
            {/* Illustration */}
            <m.div variants={fadeUp}>
              <ErrorIllustration path={path} />
            </m.div>

            {/* Error label */}
            <m.div
              variants={fadeUp}
              className="mt-9 flex justify-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/15 bg-blue-400/[0.06] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-blue-300">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.7)]" />
                ERROR_CODE: 404
              </span>
            </m.div>

            {/* Heading */}
            <m.h1
              ref={headingRef}
              tabIndex={-1}
              variants={fadeUp}
              className="mt-5 text-balance text-3xl font-bold tracking-tight text-white outline-none sm:text-4xl md:text-[42px]"
            >
              Page not found<span className="text-blue-400">.</span>
            </m.h1>

            {/* Description */}
            <m.p
              variants={fadeUp}
              className="mx-auto mt-4 max-w-md text-pretty text-sm leading-7 text-slate-400 sm:text-base sm:leading-8"
            >
              Looks like this page went missing. The link may be
              incorrect, or the page might have been moved or removed.
            </m.p>

            {/* Actions */}
            <m.div
              variants={fadeUp}
              className="mx-auto mt-8 flex w-full max-w-md flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
            >
              <a href={HOME_PATH} className={BUTTON_PRIMARY}>
                <FiHome
                  aria-hidden="true"
                  className="h-4 w-4"
                />

                <span>Back to Home</span>

                <FiArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                />
              </a>

              <button
                type="button"
                onClick={handleGoBack}
                className={BUTTON_SECONDARY}
              >
                <FiArrowLeft
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:group-hover:translate-x-0"
                />

                <span>Go Back</span>
              </button>
            </m.div>

            {/* Quick navigation */}
            <m.nav
              variants={fadeUp}
              aria-label="Portfolio sections"
              className="mx-auto mt-11 max-w-md border-t border-white/[0.07] pt-6"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-600">
                Explore other sections
              </p>

              <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
                {QUICK_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className={`group inline-flex items-center gap-1.5 rounded-sm py-1 text-sm font-medium text-slate-400 transition-colors duration-200 hover:text-blue-300 ${FOCUS_RING}`}
                    >
                      <span>{label}</span>

                      <FiArrowRight
                        aria-hidden="true"
                        className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </m.nav>

            {/* Footer */}
            <m.p
              variants={fadeUp}
              className="mt-9 font-mono text-[10px] tracking-wide text-slate-600"
            >
              <span className="text-blue-500/70">{"<"}</span>
              Built with care by Mehedi Robi
              <span className="text-blue-500/70">{" />"}</span>
            </m.p>
          </m.div>
        </main>
      </MotionConfig>
    </LazyMotion>
  );
}

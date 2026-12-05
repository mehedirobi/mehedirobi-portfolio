
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  AnimatePresence,
  MotionConfig,
  m,
  useReducedMotion,
} from "framer-motion";

import {
  FiBookOpen,
  FiCode,
  FiDownload,
  FiFileText,
  FiFolder,
  FiHome,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi";

// ==================================================
// Configuration
// ==================================================

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: FiHome },
  { id: "skills", label: "Skills", icon: FiCode },
  { id: "projects", label: "Projects", icon: FiFolder },
  { id: "education", label: "Education", icon: FiBookOpen },
  { id: "contact", label: "Contact", icon: FiMail },
];

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

const RESUME_FILENAME = "Mehedi_Hasan_Robi_Resume.pdf";
const RESUME_PATH = `${import.meta.env.BASE_URL}${RESUME_FILENAME}`;

const HEADER_OFFSET = 105;
const ACTIVATION_OFFSET = 8;
const DESKTOP_QUERY = "(min-width: 1024px)";

const ANIMATION_EASE = [0.22, 1, 0.36, 1];

// ==================================================
// Shared Styles
// ==================================================

const GLASS = `
  border border-white/[0.09]
  bg-[#101827]/95
  backdrop-blur-2xl
  shadow-[0_8px_32px_rgba(0,0,0,0.35)]
`;

const GLASS_HOVER = `
  hover:border-blue-400/20
  hover:shadow-[0_8px_35px_rgba(37,99,235,0.10)]
`;

const FOCUS_RING = `
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-blue-500
  focus-visible:ring-offset-2
  focus-visible:ring-offset-[#080d18]
`;

// ==================================================
// Hash & Section Helpers
// ==================================================

function getSectionFromHash() {
  const hash = decodeURIComponent(
    window.location.hash.slice(1)
  );

  return NAV_IDS.includes(hash) ? hash : "home";
}

function getSectionElement(id) {
  return document.getElementById(id);
}

function getSectionPosition(id) {
  const section = getSectionElement(id);

  if (!section) return null;

  return (
    section.getBoundingClientRect().top +
    window.scrollY
  );
}

function getCurrentSection() {
  const scrollY = window.scrollY;

  const sections = NAV_IDS.map((id) => {
    const top = getSectionPosition(id);

    return top === null ? null : { id, top };
  })
    .filter(Boolean)
    .sort((a, b) => a.top - b.top);

  if (!sections.length) return "home";

  const maxScroll =
    document.documentElement.scrollHeight -
    window.innerHeight;

  // At the bottom, the final section is active.
  if (maxScroll > 0 && scrollY >= maxScroll - 4) {
    return sections[sections.length - 1].id;
  }

  const activationPoint =
    scrollY + HEADER_OFFSET + ACTIVATION_OFFSET;

  let current = sections[0].id;

  for (const section of sections) {
    if (section.top <= activationPoint) {
      current = section.id;
    } else {
      break;
    }
  }

  return current;
}

// Wait for document and fonts before calculating positions.
async function waitForPageReady() {
  if (document.readyState !== "complete") {
    await new Promise((resolve) => {
      window.addEventListener("load", resolve, {
        once: true,
      });
    });
  }

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
}

function nextFrame() {
  return new Promise((resolve) => {
    requestAnimationFrame(resolve);
  });
}

// ==================================================
// Active Section Hook
// ==================================================

function useActiveSection(initialSection) {
  const [active, setActive] = useState(initialSection);

  const frameRef = useRef(null);
  const lockRef = useRef(false);
  const releaseTimerRef = useRef(null);

  const updateActiveSection = useCallback(() => {
    if (lockRef.current) return;

    const nextActive = getCurrentSection();

    setActive((previous) =>
      previous === nextActive ? previous : nextActive
    );
  }, []);

  const scheduleUpdate = useCallback(() => {
    if (lockRef.current) return;
    if (frameRef.current !== null) return;

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      updateActiveSection();
    });
  }, [updateActiveSection]);

  const activateSection = useCallback((id) => {
    if (!NAV_IDS.includes(id)) return;

    clearTimeout(releaseTimerRef.current);

    lockRef.current = true;
    setActive(id);

    // Fallback for browsers without scrollend support.
    releaseTimerRef.current = window.setTimeout(() => {
      lockRef.current = false;
      setActive(getCurrentSection());
    }, 1800);
  }, []);

  const releaseNavigationLock = useCallback(() => {
    clearTimeout(releaseTimerRef.current);

    lockRef.current = false;
    setActive(getCurrentSection());
  }, []);

  const finishNavigation = useCallback(() => {
    clearTimeout(releaseTimerRef.current);

    releaseTimerRef.current = window.setTimeout(() => {
      lockRef.current = false;
      setActive(getCurrentSection());
    }, 180);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (lockRef.current) {
        finishNavigation();
        return;
      }

      scheduleUpdate();
    };

    const handleScrollEnd = () => {
      if (lockRef.current) {
        releaseNavigationLock();
      } else {
        scheduleUpdate();
      }
    };

    const handleResize = () => {
      scheduleUpdate();
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("scrollend", handleScrollEnd);
    window.addEventListener("resize", handleResize);

    // Recalculate after layout changes.
    const observer = new ResizeObserver(() => {
      scheduleUpdate();
    });

    observer.observe(document.documentElement);

    NAV_IDS.forEach((id) => {
      const section = getSectionElement(id);

      if (section) observer.observe(section);
    });

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("resize", handleResize);

      observer.disconnect();

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      clearTimeout(releaseTimerRef.current);
    };
  }, [
    finishNavigation,
    releaseNavigationLock,
    scheduleUpdate,
    updateActiveSection,
  ]);

  return {
    active,
    setActive,
    activateSection,
    releaseNavigationLock,
    updateActiveSection,
  };
}

// ==================================================
// Brand
// ==================================================

function Brand({ onClick }) {
  return (
    <m.a
      href="#home"
      onClick={onClick}
      aria-label="Mehedi Robi - Home"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{
        duration: 0.25,
        ease: ANIMATION_EASE,
      }}
      className={`
        group pointer-events-auto
        inline-flex h-12 w-fit shrink-0
        items-center justify-center
        rounded-full px-3
        ${GLASS}
        ${GLASS_HOVER}
        transition-all duration-300
        motion-reduce:transition-none
        ${FOCUS_RING}
      `}
    >
      <span
        className="
          whitespace-nowrap text-[15px]
          font-bold tracking-tight text-white
          transition-colors duration-300
          group-hover:text-blue-300
        "
      >
        Mehedi{" "}
        <span className="
          text-blue-400
          transition-colors duration-300
          group-hover:text-blue-300
        ">
          Robi
        </span>
      </span>
    </m.a>
  );
}

// ==================================================
// Desktop Navigation Item
// ==================================================

function NavItem({ item, isActive, onClick }) {
  const Icon = item.icon;

  return (
    <m.a
      href={`#${item.id}`}
      onClick={(event) => onClick(event, item.id)}
      aria-current={isActive ? "location" : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={`
        group relative inline-flex h-10
        items-center gap-2 rounded-full
        px-4 text-[13px] font-semibold
        transition-colors duration-300
        motion-reduce:transition-none
        ${FOCUS_RING}
        focus-visible:ring-offset-0
        ${
          isActive
            ? "text-white"
            : "text-slate-400 hover:text-white"
        }
      `}
    >
      {isActive && (
        <m.span
          layoutId="navbar-active"
          aria-hidden="true"
          className="
            absolute inset-0 rounded-full
            border border-blue-400/20
            bg-gradient-to-r
            from-blue-500/20 to-indigo-500/15
            shadow-[0_0_18px_rgba(59,130,246,0.12)]
          "
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30,
          }}
        />
      )}

      <Icon
        aria-hidden="true"
        className={`
          relative z-10 h-4 w-4
          transition-all duration-300
          group-hover:-translate-y-0.5
          ${
            isActive
              ? "text-blue-400"
              : "text-slate-500 group-hover:text-blue-400"
          }
        `}
      />

      <span className="relative z-10">
        {item.label}
      </span>

      {isActive && (
        <m.span
          layoutId="navbar-dot"
          aria-hidden="true"
          className="
            absolute bottom-1 left-1/2
            h-1 w-1 -translate-x-1/2
            rounded-full bg-blue-400
          "
        />
      )}
    </m.a>
  );
}

// ==================================================
// Desktop Navigation
// ==================================================

function DesktopNavigation({ active, onClick }) {
  return (
    <nav
      aria-label="Primary navigation"
      className={`
        pointer-events-auto hidden h-14
        items-center rounded-full p-1.5
        lg:flex
        ${GLASS}
        ${GLASS_HOVER}
        transition-all duration-300
        motion-reduce:transition-none
      `}
    >
      <ul className="flex items-center gap-1">
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <NavItem
              item={item}
              isActive={active === item.id}
              onClick={onClick}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}

// ==================================================
// Resume Button
// ==================================================

function ResumeButton({
  variant = "header",
  onClick,
}) {
  const isMenu = variant === "menu";

  return (
    <m.a
      href={RESUME_PATH}
      download={RESUME_FILENAME}
      onClick={onClick}
      aria-label="Download Resume PDF"
      title="Download Resume PDF"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{
        duration: 0.25,
        ease: ANIMATION_EASE,
      }}
      className={`
        group pointer-events-auto
        relative inline-flex h-12 shrink-0
        items-center justify-center gap-2
        overflow-hidden rounded-full
        ${GLASS}
        ${GLASS_HOVER}
        text-sm font-semibold text-white
        transition-all duration-300
        motion-reduce:transition-none
        ${FOCUS_RING}
        ${
          isMenu
            ? "w-full px-4"
            : "w-11 px-0 sm:w-auto sm:px-4"
        }
      `}
    >
      <span
        aria-hidden="true"
        className="
          absolute inset-0 rounded-full
          bg-blue-500/[0.06]
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      <span className="relative z-10 inline-flex shrink-0">
        <FiFileText
          aria-hidden="true"
          className="
            h-[17px] w-[17px]
            transition-transform duration-300
            group-hover:-translate-y-0.5
          "
        />

        <FiDownload
          aria-hidden="true"
          className="
            absolute -bottom-1 -right-1
            h-2.5 w-2.5
            rounded-full bg-[#101827]
            text-blue-400
            transition-transform duration-300
            group-hover:translate-y-0.5
          "
        />
      </span>

      <span
        className={`
          relative z-10 whitespace-nowrap
          transition-colors duration-300
          group-hover:text-blue-300
          ${isMenu ? "" : "hidden sm:inline"}
        `}
      >
        Download Resume
      </span>
    </m.a>
  );
}

// ==================================================
// Mobile Navigation Item
// ==================================================

function MobileNavItem({
  item,
  isActive,
  onClick,
}) {
  const Icon = item.icon;

  return (
    <a
      href={`#${item.id}`}
      onClick={(event) => onClick(event, item.id)}
      aria-current={isActive ? "location" : undefined}
      className={`
        group flex min-h-12 w-full
        items-center gap-3 rounded-xl
        border px-4 text-sm font-semibold
        transition-all duration-300
        motion-reduce:transition-none
        ${FOCUS_RING}
        focus-visible:ring-offset-0
        ${
          isActive
            ? "border-blue-400/15 bg-blue-500/10 text-white"
            : "border-transparent text-slate-400 hover:border-white/[0.06] hover:bg-white/[0.05] hover:text-white"
        }
      `}
    >
      <Icon
        aria-hidden="true"
        className={`
          h-4 w-4
          transition-all duration-300
          group-hover:translate-x-0.5
          ${
            isActive
              ? "text-blue-400"
              : "text-slate-500 group-hover:text-blue-400"
          }
        `}
      />

      <span>{item.label}</span>

      {isActive && (
        <span
          aria-hidden="true"
          className="
            ml-auto h-1.5 w-1.5 rounded-full
            bg-blue-400
            shadow-[0_0_8px_rgba(96,165,250,0.7)]
          "
        />
      )}
    </a>
  );
}

// ==================================================
// Mobile Menu Toggle
// ==================================================

function MenuToggle({
  open,
  onClick,
  buttonRef,
  controlsId,
}) {
  return (
    <m.button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label={open ? "Close navigation" : "Open navigation"}
      aria-expanded={open}
      aria-controls={controlsId}
      whileTap={{ scale: 0.93 }}
      className={`
        pointer-events-auto
        inline-flex h-11 w-11 shrink-0
        items-center justify-center
        rounded-full text-slate-300
        ${GLASS}
        transition-all duration-300
        hover:border-blue-400/20
        hover:bg-blue-500/10
        hover:text-blue-400
        motion-reduce:transition-none
        lg:hidden
        ${FOCUS_RING}
      `}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={open ? "close" : "menu"}
          initial={{
            opacity: 0,
            rotate: -45,
            scale: 0.7,
          }}
          animate={{
            opacity: 1,
            rotate: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            rotate: 45,
            scale: 0.7,
          }}
          transition={{ duration: 0.18 }}
          className="inline-flex"
        >
          {open ? (
            <FiX className="h-5 w-5" />
          ) : (
            <FiMenu className="h-5 w-5" />
          )}
        </m.span>
      </AnimatePresence>
    </m.button>
  );
}

// ==================================================
// Main Navbar
// ==================================================

export default function Navbar() {
  const menuId = useId();
  const menuButtonRef = useRef(null);

  const [open, setOpen] = useState(false);

  // Read the hash immediately during the first render.
  // This prevents the navbar from initially selecting Home
  // when the browser is opened at /#skills or /#projects.
  const initialSectionRef = useRef(getSectionFromHash());

  const {
    active,
    activateSection,
    releaseNavigationLock,
    updateActiveSection,
  } = useActiveSection(initialSectionRef.current);

  const reduceMotion = useReducedMotion();

  // ------------------------------------------------
  // Mobile Menu Controls
  // ------------------------------------------------

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);

    if (restoreFocus) {
      menuButtonRef.current?.focus();
    }
  }, []);

  // ------------------------------------------------
  // Scroll to Section
  // ------------------------------------------------

  const scrollToSection = useCallback(
    (
      id,
      {
        updateHistory = true,
        behavior = "smooth",
      } = {}
    ) => {
      if (!NAV_IDS.includes(id)) return;

      const section = getSectionElement(id);

      if (!section) {
        console.warn(
          `Navbar: Could not find section with id "${id}".`
        );
        return;
      }

      activateSection(id);

      // Keep the URL synchronized with navigation.
      const targetHash = `#${id}`;

      if (
        updateHistory &&
        window.location.hash !== targetHash
      ) {
        window.history.pushState(
          { section: id },
          "",
          targetHash
        );
      }

      const targetPosition =
        section.getBoundingClientRect().top +
        window.scrollY -
        HEADER_OFFSET;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: reduceMotion ? "auto" : behavior,
      });

      closeMenu(false);
    },
    [activateSection, closeMenu, reduceMotion]
  );

  // ------------------------------------------------
  // Navigation Click Handler
  // ------------------------------------------------

  const handleNavigation = useCallback(
    (event, id) => {
      event.preventDefault();
      scrollToSection(id);
    },
    [scrollToSection]
  );

  // ------------------------------------------------
  // Brand Click Handler
  // ------------------------------------------------

  const handleBrandClick = useCallback(
    (event) => {
      event.preventDefault();
      scrollToSection("home");
    },
    [scrollToSection]
  );

  // ------------------------------------------------
  // Initial Hash Restoration
  // ------------------------------------------------

  useLayoutEffect(() => {
    const previousRestoration =
      window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";

    let cancelled = false;
    let frameOne;
    let frameTwo;

    const restoreInitialSection = async () => {
      await waitForPageReady();

      if (cancelled) return;

      // Wait for React and browser layout calculations.
      await nextFrame();
      await nextFrame();

      if (cancelled) return;

      const id = getSectionFromHash();
      const section = getSectionElement(id);

      if (!section) {
        console.warn(
          `Navbar: Initial section "${id}" was not found.`
        );
        return;
      }

      // Restore the exact section from the URL.
      scrollToSection(id, {
        updateHistory: false,
        behavior: "auto",
      });

      // One additional correction after the scroll is applied.
      frameOne = requestAnimationFrame(() => {
        if (cancelled) return;

        frameTwo = requestAnimationFrame(() => {
          if (cancelled) return;

          const currentSection = getSectionElement(id);

          if (!currentSection) return;

          const correctedPosition =
            currentSection.getBoundingClientRect().top +
            window.scrollY -
            HEADER_OFFSET;

          window.scrollTo({
            top: Math.max(0, correctedPosition),
            behavior: "auto",
          });

          releaseNavigationLock();
          updateActiveSection();
        });
      });
    };

    restoreInitialSection();

    return () => {
      cancelled = true;

      cancelAnimationFrame(frameOne);
      cancelAnimationFrame(frameTwo);

      window.history.scrollRestoration =
        previousRestoration;
    };
  }, [
    scrollToSection,
    releaseNavigationLock,
    updateActiveSection,
  ]);

  // ------------------------------------------------
  // Browser Back / Forward
  // ------------------------------------------------

  useEffect(() => {
    const handleHistoryNavigation = () => {
      const id = getSectionFromHash();

      scrollToSection(id, {
        updateHistory: false,
        behavior: "auto",
      });

      requestAnimationFrame(() => {
        releaseNavigationLock();
      });
    };

    window.addEventListener(
      "popstate",
      handleHistoryNavigation
    );

    return () => {
      window.removeEventListener(
        "popstate",
        handleHistoryNavigation
      );
    };
  }, [scrollToSection, releaseNavigationLock]);

  // ------------------------------------------------
  // Handle External Hash Changes
  // ------------------------------------------------

  useEffect(() => {
    const handleHashChange = () => {
      const id = getSectionFromHash();

      scrollToSection(id, {
        updateHistory: false,
        behavior: "auto",
      });
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener(
        "hashchange",
        handleHashChange
      );
    };
  }, [scrollToSection]);

  // ------------------------------------------------
  // Close Menu on Desktop Resize
  // ------------------------------------------------

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);

    const handleChange = (event) => {
      if (event.matches) {
        setOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // ------------------------------------------------
  // Lock Background Scroll + Escape Key
  // ------------------------------------------------

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [open, closeMenu]);

  // ------------------------------------------------
  // Render
  // ------------------------------------------------

  return (
    <MotionConfig reducedMotion="user">
      <>
        <header
          className="
            fixed inset-x-0 top-0 z-50
            px-4 pt-4
            sm:px-6 sm:pt-5
            lg:px-8
          "
        >
          <div
            className="
              relative mx-auto flex max-w-7xl
              items-center justify-between gap-3
              lg:grid lg:grid-cols-[1fr_auto_1fr]
            "
          >
            <Brand onClick={handleBrandClick} />

            <DesktopNavigation
              active={active}
              onClick={handleNavigation}
            />

            <div
              className="
                flex items-center justify-end gap-2
                lg:justify-self-end
              "
            >
              <ResumeButton />

              <MenuToggle
                open={open}
                onClick={() => setOpen((previous) => !previous)}
                buttonRef={menuButtonRef}
                controlsId={menuId}
              />
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
              {open && (
                <m.div
                  id={menuId}
                  initial={{
                    opacity: 0,
                    y: -12,
                    scale: 0.97,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -8,
                    scale: 0.98,
                  }}
                  transition={{
                    duration: 0.22,
                    ease: "easeOut",
                  }}
                  className={`
                    pointer-events-auto
                    absolute right-0 top-full mt-3
                    w-full origin-top-right
                    rounded-2xl p-3
                    sm:w-80 lg:hidden
                    ${GLASS}
                  `}
                >
                  <nav
                    aria-label="Mobile navigation"
                    className="
                      max-h-[calc(100dvh-7rem)]
                      overflow-y-auto
                    "
                  >
                    <ul className="flex flex-col gap-1">
                      {NAV_ITEMS.map((item) => (
                        <li key={item.id}>
                          <MobileNavItem
                            item={item}
                            isActive={active === item.id}
                            onClick={handleNavigation}
                          />
                        </li>
                      ))}
                    </ul>

                    <div
                      className="
                        mt-3 border-t
                        border-white/[0.08]
                        pt-3 sm:hidden
                      "
                    >
                      <ResumeButton
                        variant="menu"
                        onClick={() => closeMenu(false)}
                      />
                    </div>
                  </nav>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {/* Mobile Backdrop */}
        <AnimatePresence>
          {open && (
            <m.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => closeMenu(false)}
              className="
                fixed inset-0 z-40
                bg-black/50 backdrop-blur-[2px]
                lg:hidden
              "
            />
          )}
        </AnimatePresence>
      </>
    </MotionConfig>
  );
}

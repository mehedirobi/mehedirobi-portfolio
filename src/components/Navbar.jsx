
import {
  useCallback,
  useEffect,
  useId,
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

const RESUME_PATH =
  `${import.meta.env.BASE_URL}Mehedi_Hasan_Robi_Resume.pdf`;

const RESUME_FILENAME = "Mehedi_Hasan_Robi_Resume.pdf";

const HEADER_OFFSET = 105;
const DESKTOP_QUERY = "(min-width: 1024px)";

// ==================================================
// Shared Styles
// ==================================================

const GLASS = `
  border border-white/[0.09]
  bg-[#101827]/95
  backdrop-blur-2xl
  shadow-[0_8px_32px_rgba(0,0,0,0.35)]
`;

const FOCUS_RING = `
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-blue-500
  focus-visible:ring-offset-2
  focus-visible:ring-offset-[#080d18]
`;

// ==================================================
// Active Section Hook
// ==================================================

function useActiveSection() {
  const [active, setActive] = useState("home");

  const frameRef = useRef(null);
  const navigationLockRef = useRef(false);
  const releaseTimerRef = useRef(null);

  const updateActiveSection = useCallback(() => {
    const scrollY = window.scrollY;

    const sections = NAV_IDS
      .map((id) => {
        const element = document.getElementById(id);

        if (!element) return null;

        const rect = element.getBoundingClientRect();

        return {
          id,
          top: rect.top + scrollY,
          bottom: rect.bottom + scrollY,
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.top - b.top);

    if (!sections.length) return;

    const isAtBottom =
      window.innerHeight + scrollY >=
      document.documentElement.scrollHeight - 5;

    if (isAtBottom) {
      setActive(sections[sections.length - 1].id);
      return;
    }

    const activationPoint = scrollY + HEADER_OFFSET + 5;

    let current = sections[0].id;

    for (const section of sections) {
      if (section.top <= activationPoint) {
        current = section.id;
      } else {
        break;
      }
    }

    setActive(current);
  }, []);

  // Schedule active section calculation.
  const scheduleUpdate = useCallback(() => {
    if (navigationLockRef.current) return;

    if (frameRef.current) return;

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      updateActiveSection();
    });
  }, [updateActiveSection]);

  // Immediately activate the selected navigation item.
  const activateSection = useCallback((id) => {
    window.clearTimeout(releaseTimerRef.current);

    navigationLockRef.current = true;

    setActive(id);
  }, []);

  // Release programmatic navigation lock after scrolling.
  const releaseNavigationLock = useCallback(() => {
    window.clearTimeout(releaseTimerRef.current);

    navigationLockRef.current = false;

    updateActiveSection();
  }, [updateActiveSection]);

  const finishNavigation = useCallback(() => {
    window.clearTimeout(releaseTimerRef.current);

    // Fallback for browsers without scrollend support.
    releaseTimerRef.current = window.setTimeout(() => {
      releaseNavigationLock();
    }, 180);
  }, [releaseNavigationLock]);

  useEffect(() => {
    const handleScroll = () => {
      if (navigationLockRef.current) {
        finishNavigation();
        return;
      }

      scheduleUpdate();
    };

    const handleScrollEnd = () => {
      if (navigationLockRef.current) {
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

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("resize", handleResize);

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }

      window.clearTimeout(releaseTimerRef.current);
    };
  }, [
    finishNavigation,
    releaseNavigationLock,
    scheduleUpdate,
    updateActiveSection,
  ]);

  return {
    active,
    activateSection,
    updateActiveSection,
  };
}

// ==================================================
// Brand
// ==================================================

function Brand({ onClick }) {
  return (
    <m.a
      href="/"
      onClick={onClick}
      aria-label="Mehedi Robi - Home"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.25 }}
      className={`
        group pointer-events-auto
        inline-flex h-12 items-center gap-3
        rounded-full pr-3
        ${FOCUS_RING}
      `}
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

      <span
        className="
          whitespace-nowrap text-[15px]
          font-bold tracking-tight text-white
          transition-colors duration-300
          group-hover:text-blue-300
        "
      >
        Mehedi{" "}
        <span className="text-blue-400">Robi</span>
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
        lg:flex ${GLASS}
        transition-all duration-300
        hover:border-blue-400/20
        hover:shadow-[0_8px_35px_rgba(37,99,235,0.10)]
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

function ResumeButton({ variant = "header", onClick }) {
  const isMenu = variant === "menu";

  return (
    <m.a
      href={RESUME_PATH}
      download={RESUME_FILENAME}
      onClick={onClick}
      aria-label="Download Resume PDF"
      title="Download Resume PDF"
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.2 }}
      className={`
        group pointer-events-auto
        relative inline-flex h-11
        items-center justify-center gap-2
        overflow-hidden rounded-full
        border border-blue-400/20
        bg-gradient-to-r from-blue-600 to-indigo-600
        px-5 text-sm font-semibold text-white
        shadow-lg shadow-blue-600/20
        transition-all duration-300
        hover:border-blue-300/40
        hover:from-blue-500 hover:to-indigo-500
        hover:shadow-xl hover:shadow-blue-600/30
        ${FOCUS_RING}
        ${
          isMenu
            ? "w-full"
            : "w-11 px-0 sm:w-auto sm:px-5"
        }
      `}
    >
      <span
        aria-hidden="true"
        className="
          absolute inset-0
          bg-gradient-to-r from-indigo-500 to-blue-500
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      {/* Resume document icon */}
      <span className="relative z-10 inline-flex">
        <FiFileText
          aria-hidden="true"
          className="
            h-[17px] w-[17px]
            transition-transform duration-300
            group-hover:-translate-y-0.5
          "
        />

        {/* Download indicator */}
        <FiDownload
          aria-hidden="true"
          className="
            absolute -bottom-1 -right-1
            h-2.5 w-2.5
            rounded-full bg-indigo-600
            text-white
            transition-transform duration-300
            group-hover:translate-y-0.5
          "
        />
      </span>

      <span
        className={`
          relative z-10 whitespace-nowrap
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
      aria-label={
        open ? "Close navigation" : "Open navigation"
      }
      aria-expanded={open}
      aria-controls={controlsId}
      whileTap={{ scale: 0.93 }}
      className={`
        pointer-events-auto
        inline-flex h-11 w-11
        items-center justify-center
        rounded-full text-slate-300
        transition-all duration-300
        hover:border-blue-400/20
        hover:bg-blue-500/10
        hover:text-blue-400
        lg:hidden
        ${GLASS}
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

  const {
    active,
    activateSection,
    updateActiveSection,
  } = useActiveSection();

  const reduceMotion = useReducedMotion();

  // Close mobile menu.
  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);

    if (restoreFocus) {
      menuButtonRef.current?.focus();
    }
  }, []);

  // Navigate to a specific section.
  const navigateToSection = useCallback(
    (id) => {
      const section = document.getElementById(id);

      if (!section) {
        console.warn(
          `Navbar: Section with id "${id}" was not found.`
        );
        return;
      }

      // Immediately update active navigation.
      activateSection(id);

      // Update URL without reloading the page.
      const newUrl = `${window.location.pathname}${window.location.search}#${id}`;

      window.history.pushState(null, "", newUrl);

      // Calculate the exact scroll position.
      const targetPosition =
        section.getBoundingClientRect().top +
        window.scrollY -
        HEADER_OFFSET;

      // Scroll to the selected section.
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: reduceMotion ? "instant" : "smooth",
      });

      // Close mobile menu.
      closeMenu(false);
    },
    [activateSection, closeMenu, reduceMotion]
  );

  // Handle desktop and mobile navigation clicks.
  const handleNavigation = useCallback(
    (event, id) => {
      event.preventDefault();

      // If currently on another route, navigate to homepage first.
      if (window.location.pathname !== "/") {
        window.location.href = `/#${id}`;
        return;
      }

      navigateToSection(id);
    },
    [navigateToSection]
  );

  // Handle brand click.
  const handleBrandClick = useCallback(
    (event) => {
      // Let normal navigation handle other routes.
      if (window.location.pathname !== "/") {
        return;
      }

      event.preventDefault();

      navigateToSection("home");
    },
    [navigateToSection]
  );

  // Handle browser back and forward navigation.
  useEffect(() => {
    const handleHistoryNavigation = () => {
      const id = window.location.hash.replace("#", "");

      const target = NAV_IDS.includes(id) ? id : "home";

      const section = document.getElementById(target);

      if (!section) return;

      activateSection(target);

      const top =
        section.getBoundingClientRect().top +
        window.scrollY -
        HEADER_OFFSET;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: "auto",
      });

      updateActiveSection();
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
  }, [activateSection, updateActiveSection]);

  // Handle direct URL hash navigation on page load.
  useEffect(() => {
    const id = window.location.hash.replace("#", "");

    if (!NAV_IDS.includes(id)) return;

    const frame = requestAnimationFrame(() => {
      navigateToSection(id);
    });

    return () => cancelAnimationFrame(frame);
  }, [navigateToSection]);

  // Close mobile menu on desktop resize.
  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);

    const handleChange = (event) => {
      if (event.matches) {
        setOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
    };
  }, []);

  // Lock background scroll and support Escape.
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

  return (
    <MotionConfig reducedMotion="user">
      <>
        {/* Header */}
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
            {/* Brand */}
            <Brand onClick={handleBrandClick} />

            {/* Desktop Navigation */}
            <DesktopNavigation
              active={active}
              onClick={handleNavigation}
            />

            {/* Header Actions */}
            <div
              className="
                flex items-center justify-end gap-2
                lg:justify-self-end
              "
            >
              <ResumeButton />

              <MenuToggle
                open={open}
                onClick={() =>
                  setOpen((previous) => !previous)
                }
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

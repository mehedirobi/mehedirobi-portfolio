import { useEffect, useState } from "react";
import {
  MotionConfig,
  m,
  useReducedMotion,
} from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { OptimizedImage } from "./UI";

// Configuration

// IMPORTANT: Match this value with your actual Navbar height.
const NAVBAR_HEIGHT = "5rem";

const HERO = {
  name: "Mehedi Robi",

  roles: [
    "Software Developer",
    "Frontend Developer",
    "MERN Stack Developer",
    "Full-Stack Developer",
  ],

  description:
    "I build modern, responsive, and user-focused web applications with a focus on clean code, performance, and practical problem-solving.",

  image:
    "/projects/optimized/mehedi-robi-professional-800.webp",

  imageSrcSet:
    "/projects/optimized/mehedi-robi-professional-480.webp 480w, /projects/optimized/mehedi-robi-professional-800.webp 800w",

  socials: [
    {
      href: "https://github.com/mehedirobi",
      icon: FaGithub,
      label: "GitHub",
    },
    {
      href: "https://www.linkedin.com/in/mehedirobii/",
      icon: FaLinkedin,
      label: "LinkedIn",
    },
    {
      href: "mailto:mehedirobidev@gmail.com",
      icon: HiOutlineMail,
      label: "Email",
    },
  ],
};

// Animation Configuration
const EASE = [0.22, 1, 0.36, 1];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12,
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
      duration: 0.65,
      ease: EASE,
    },
  },
};

const fadeIn = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    y: 8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASE,
    },
  },
};

// Greeting
function Greeting() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.div
      variants={fadeUp}
      className="
        group inline-flex items-center gap-2.5
        rounded-full
        border border-white/10
        bg-white/[0.045]
        px-4 py-2
        text-[13px] font-medium
        tracking-wide text-muted
        shadow-sm backdrop-blur-md
        transition-colors duration-300
        hover:border-accent/30
        hover:bg-accent/[0.07]
      "
    >
      <span className="relative flex h-2 w-2 shrink-0">
        {!shouldReduceMotion && (
          <span
            aria-hidden="true"
            className="
              absolute inset-0
              animate-ping rounded-full
              bg-emerald-400 opacity-30
              motion-reduce:animate-none
            "
          />
        )}

        <span
          aria-hidden="true"
          className="
            relative h-2 w-2 rounded-full
            bg-emerald-400
            shadow-[0_0_8px_rgba(52,211,153,0.5)]
          "
        />
      </span>

      <span>Hi There! 👋</span>
    </m.div>
  );
}

// Typing Animation
function AnimatedRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const currentRole = HERO.roles[roleIndex];

    const isComplete = text === currentRole;
    const isEmpty = text.length === 0;

    const delay = isComplete
      ? 1800
      : isEmpty && isDeleting
        ? 350
        : isDeleting
          ? 45
          : 85;

    const timeout = window.setTimeout(() => {
      if (isComplete) {
        setIsDeleting(true);
        return;
      }

      if (isEmpty && isDeleting) {
        setIsDeleting(false);
        setRoleIndex(
          (previous) => (previous + 1) % HERO.roles.length
        );
        return;
      }

      setText(
        currentRole.slice(
          0,
          text.length + (isDeleting ? -1 : 1)
        )
      );
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [text, isDeleting, roleIndex, shouldReduceMotion]);

  const displayedRole = shouldReduceMotion
    ? HERO.roles[0]
    : text;

  return (
    <m.div
      variants={fadeUp}
      className="
        mt-4 flex min-h-9
        items-center justify-center gap-2
        text-lg font-medium
        sm:text-xl lg:justify-start
      "
    >
      <span
        aria-hidden="true"
        className="text-accent"
      >
        {"<"}
      </span>

      <span
        className="
          inline-flex min-w-[19ch]
          items-center whitespace-nowrap
          text-left
        "
      >
        <span
          aria-hidden="true"
          className="
            bg-gradient-to-r
            from-blue-500 to-indigo-500
            bg-clip-text text-transparent
          "
        >
          {displayedRole}
        </span>

        {!shouldReduceMotion && (
          <m.span
            aria-hidden="true"
            animate={{ opacity: [1, 0, 1] }}
            transition={{
              duration: 0.85,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              ml-1 h-5 w-[2px]
              shrink-0 rounded-full
              bg-accent
            "
          />
        )}
      </span>

      <span
        aria-hidden="true"
        className="text-accent"
      >
        {"/>"}
      </span>
    </m.div>
  );
}

// Social Links
function SocialLinks() {
  return (
    <m.ul
      variants={fadeUp}
      aria-label="Social and contact links"
      className="
        mt-8 flex items-center
        justify-center gap-3
        lg:justify-start
      "
    >
      {HERO.socials.map(({ href, icon: Icon, label }) => {
        const isExternal = !href.startsWith("mailto:");

        return (
          <li key={label}>
            <a
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={
                isExternal
                  ? "noopener noreferrer"
                  : undefined
              }
              aria-label={label}
              title={label}
              className="
                group inline-flex h-11 w-11
                items-center justify-center
                rounded-xl
                border border-default
                bg-surface/70
                text-muted shadow-sm
                transition-all duration-300 ease-out
                hover:-translate-y-1
                hover:border-accent/40
                hover:bg-accent/10
                hover:text-accent
                hover:shadow-lg
                hover:shadow-accent/10
                active:scale-95
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-accent
                motion-reduce:transition-none
                motion-reduce:hover:translate-y-0
              "
            >
              <Icon
                aria-hidden="true"
                className="
                  h-5 w-5
                  transition-transform duration-300
                  group-hover:scale-110
                "
              />
            </a>
          </li>
        );
      })}
    </m.ul>
  );
}

// Profile Image
function ProfileImage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.div
      variants={fadeIn}
      className="
        relative isolate w-full
        max-w-[220px]
        sm:max-w-[260px]
        lg:max-w-[320px]
        xl:max-w-[350px]
      "
    >
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="
          absolute -inset-8 -z-10
          rounded-full
          bg-gradient-to-br
          from-blue-500/20
          via-indigo-500/15
          to-purple-500/20
          blur-3xl
        "
      />

      {/* Decorative Ring */}
      <div
        aria-hidden="true"
        className="
          absolute -inset-3 -z-10
          rounded-full
          border border-accent/15
        "
      />

      {/* Profile Image */}
      <m.div
        whileHover={
          shouldReduceMotion
            ? undefined
            : { scale: 1.025, y: -4 }
        }
        transition={{
          duration: 0.4,
          ease: EASE,
        }}
        className="
          aspect-square overflow-hidden
          rounded-full
          bg-gradient-to-br
          from-blue-500
          via-indigo-500
          to-purple-600
          p-[3px]
          shadow-[0_20px_65px_-25px_rgba(59,130,246,0.5)]
        "
      >
        <div className="
          h-full w-full overflow-hidden
          rounded-full bg-canvas p-1.5
        ">
          <div className="
            h-full w-full overflow-hidden
            rounded-full bg-surface
          ">
            <OptimizedImage
              src={HERO.image}
              srcSet={HERO.imageSrcSet}
              sizes="
                (max-width: 640px) 220px,
                (max-width: 1024px) 260px,
                (max-width: 1280px) 320px,
                350px
              "
              alt={`Professional portrait of ${HERO.name}`}
              width="800"
              height="800"
              loading="eager"
              fetchPriority="high"
              className="
                block h-full w-full
                object-cover object-center
              "
            />
          </div>
        </div>
      </m.div>

      {/* Floating Accent */}
      {!shouldReduceMotion && (
        <m.div
          aria-hidden="true"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute right-1 top-10
            h-4 w-4 rounded-full
            border-[3px] border-canvas
            bg-blue-500 shadow-lg
          "
        />
      )}
    </m.div>
  );
}

// Main Hero
export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        aria-labelledby="hero-heading"
        style={{
          "--navbar-height": NAVBAR_HEIGHT,
        }}
        className="
          relative isolate
          flex min-h-svh flex-col
          overflow-hidden
          bg-canvas
          pt-[var(--navbar-height)]
          scroll-mt-[var(--navbar-height)]
        "
      >
        {/* Background Effects */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            overflow-hidden
          "
        >
          <div className="
            absolute -right-40 -top-40
            h-96 w-96 rounded-full
            bg-blue-500/[0.06]
            blur-[110px]
          " />

          <div className="
            absolute -bottom-40 -left-40
            h-96 w-96 rounded-full
            bg-indigo-500/[0.06]
            blur-[110px]
          " />
        </div>

        {/* Navbar-adjusted Viewport */}
        <div
          className="
            relative mx-auto flex w-full
            flex-1 items-center
            min-h-[calc(100svh-var(--navbar-height))]
            max-w-7xl
            box-border
            px-5 py-8
            sm:px-8 sm:py-10
            lg:px-10 lg:py-6
          "
        >
          <m.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="
              grid w-full
              grid-cols-1
              items-center
              gap-10
              lg:grid-cols-12
              lg:gap-12
              xl:gap-16
            "
          >
            {/* Left Content */}
            <div
              className="
                order-2 mx-auto flex
                w-full max-w-2xl
                flex-col items-center
                text-center
                lg:order-1
                lg:col-span-7
                lg:items-start
                lg:text-left
              "
            >
              <Greeting />

              {/* Name */}
              <m.h1
                id="hero-heading"
                variants={fadeUp}
                className="
                  mt-6
                  text-[2.35rem]
                  font-semibold
                  leading-[1.2]
                  tracking-[-0.045em]
                  text-strong
                  sm:text-5xl
                  lg:text-[3.35rem]
                  xl:text-[3.75rem]
                "
              >
                I'm{" "}
                <span className="
                  bg-gradient-to-r
                  from-blue-500
                  to-indigo-500
                  bg-clip-text
                  text-transparent
                ">
                  Mehedi Robi
                </span>
                <span className="text-accent">.</span>
              </m.h1>

              {/* Animated Role */}
              <AnimatedRole />

              {/* Description */}
              <m.p
                variants={fadeUp}
                className="
                  mt-5 max-w-lg
                  text-pretty
                  text-[15px]
                  leading-7
                  text-primary
                  sm:text-base
                  sm:leading-8
                "
              >
                {HERO.description}
              </m.p>

              {/* Contact Links */}
              <SocialLinks />
            </div>

            {/* Right Profile Image */}
            <div
              className="
                order-1 flex
                justify-center
                lg:order-2
                lg:col-span-5
              "
            >
              <ProfileImage />
            </div>
          </m.div>
        </div>
      </section>
    </MotionConfig>
  );
}

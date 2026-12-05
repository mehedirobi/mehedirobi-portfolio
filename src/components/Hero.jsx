
import { useEffect, useState } from "react";
import {
  MotionConfig,
  m,
  useReducedMotion,
} from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { OptimizedImage } from "./UI";

// --------------------------------------------------
// Configuration
// --------------------------------------------------

const NAVBAR_HEIGHT = "5rem";

const TYPE_SPEED = 75;
const DELETE_SPEED = 38;
const ROLE_PAUSE = 1500;
const ROLE_CHANGE_DELAY = 350;

const HERO = {
  name: "Mehedi Robi",

  roles: [
    "Software Engineer",
    "Frontend Developer",
    "Full-Stack Developer",
    "React Developer",
  ],

  description:
    "I'm Mehedi Hasan Robi, an aspiring Software Engineer from Dhaka, Bangladesh, currently pursuing a Diploma in Computer Science & Technology. I build responsive, user-focused web applications using JavaScript, React, and Node.js. I'm passionate about clean code, problem-solving, and continuously improving my software engineering skills.",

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

// --------------------------------------------------
// Animation Configuration
// --------------------------------------------------

const EASE = [0.22, 1, 0.36, 1];

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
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
    scale: 0.97,
  },

  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: EASE,
    },
  },
};

// --------------------------------------------------
// Greeting
// --------------------------------------------------

function Greeting() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.div
      variants={fadeUp}
      className="
        inline-flex items-center gap-2.5
        rounded-full border border-white/10
        bg-white/[0.045]
        px-3.5 py-2
        text-xs font-medium tracking-wide
        text-muted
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

// --------------------------------------------------
// Typewriter Role
// --------------------------------------------------

function AnimatedRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const currentRole = HERO.roles[roleIndex];

  useEffect(() => {
    if (shouldReduceMotion) {
      const interval = window.setInterval(() => {
        setRoleIndex((previous) => (
          (previous + 1) % HERO.roles.length
        ));
      }, ROLE_PAUSE + 1200);

      return () => window.clearInterval(interval);
    }

    let delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;

    if (!isDeleting && text === currentRole) {
      delay = ROLE_PAUSE;
    }

    if (isDeleting && text.length === 0) {
      delay = ROLE_CHANGE_DELAY;
    }

    const timeout = window.setTimeout(() => {
      // Full role typed: start deleting.
      if (!isDeleting && text === currentRole) {
        setIsDeleting(true);
        return;
      }

      // Current role deleted: move to the next role.
      if (isDeleting && text.length === 0) {
        setRoleIndex(
          (previous) => (previous + 1) % HERO.roles.length
        );

        setIsDeleting(false);
        return;
      }

      // Type or delete one character.
      setText(
        isDeleting
          ? currentRole.slice(0, text.length - 1)
          : currentRole.slice(0, text.length + 1)
      );
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [
    text,
    isDeleting,
    currentRole,
    shouldReduceMotion,
  ]);

  // Reset displayed text when the role changes.
  useEffect(() => {
    if (shouldReduceMotion) return;

    if (!isDeleting && text.length === 0) return;

    if (!isDeleting && text.length > 0) return;

    if (isDeleting && text.length === 0) return;
  }, [roleIndex, shouldReduceMotion]);

  const displayedText = shouldReduceMotion
    ? currentRole
    : text;

  return (
    <m.div
      variants={fadeUp}
      className="
        mt-3 flex min-h-9
        items-center justify-center gap-2
        font-mono text-base font-medium
        sm:text-lg
        lg:justify-start
      "
    >
      {/* Opening Code Tag */}
      <span
        aria-hidden="true"
        className="shrink-0 text-accent"
      >
        {"<"}
      </span>

      {/* Typing Text */}
      <span
        className="
          grid min-w-0
          items-center
          text-left
        "
      >
        {/* Reserve width for the longest role */}
        <span
          aria-hidden="true"
          className="
            invisible col-start-1 row-start-1
            whitespace-nowrap
          "
        >
          Full-Stack Developer
        </span>

        <span
          className="
            col-start-1 row-start-1
            inline-flex items-center
            whitespace-nowrap
            bg-gradient-to-r
            from-blue-400 via-blue-500
            to-indigo-500
            bg-clip-text
            text-transparent
          "
          aria-live="polite"
          aria-atomic="true"
        >
          <span>{displayedText}</span>

          {/* Blinking Cursor */}
          {!shouldReduceMotion && (
            <span
              aria-hidden="true"
              className="
                ml-1 inline-block
                h-[1.15em] w-[2px]
                shrink-0 rounded-full
                bg-blue-400
                animate-pulse
              "
            />
          )}
        </span>
      </span>

      {/* Closing Code Tag */}
      <span
        aria-hidden="true"
        className="shrink-0 text-accent"
      >
        {"/>"}
      </span>
    </m.div>
  );
}

// --------------------------------------------------
// Social Links
// --------------------------------------------------

function SocialLinks() {
  return (
    <m.ul
      variants={fadeUp}
      aria-label="Social and contact links"
      className="
        mt-6 flex items-center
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
              rel={isExternal ? "noopener noreferrer" : undefined}
              aria-label={label}
              title={label}
              className="
                group inline-flex h-10 w-10
                items-center justify-center
                rounded-xl border border-default
                bg-surface/70
                text-muted shadow-sm
                transition-all duration-300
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
                  h-[18px] w-[18px]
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

// --------------------------------------------------
// Profile Image
// --------------------------------------------------

function ProfileImage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.div
      variants={fadeIn}
      className="
        relative isolate w-full
        max-w-[165px]
        sm:max-w-[200px]
        md:max-w-[230px]
        lg:max-w-[270px]
        xl:max-w-[310px]
      "
    >
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="
          absolute -inset-7 -z-10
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
          duration: 0.45,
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
        <div
          className="
            h-full w-full overflow-hidden
            rounded-full bg-canvas p-1.5
          "
        >
          <div
            className="
              h-full w-full overflow-hidden
              rounded-full bg-surface
            "
          >
            <OptimizedImage
              src={HERO.image}
              srcSet={HERO.imageSrcSet}
              sizes="
                (max-width: 640px) 165px,
                (max-width: 768px) 200px,
                (max-width: 1024px) 230px,
                (max-width: 1280px) 270px,
                310px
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
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute right-0 top-8
            h-3.5 w-3.5 rounded-full
            border-[3px] border-canvas
            bg-blue-500 shadow-lg
          "
        />
      )}
    </m.div>
  );
}

// --------------------------------------------------
// Main Hero
// --------------------------------------------------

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
          <div
            className="
              absolute -right-40 -top-40
              h-96 w-96 rounded-full
              bg-blue-500/[0.06]
              blur-[110px]
            "
          />

          <div
            className="
              absolute -bottom-40 -left-40
              h-96 w-96 rounded-full
              bg-indigo-500/[0.06]
              blur-[110px]
            "
          />

          <div
            className="
              absolute left-1/2 top-1/2
              h-80 w-80 -translate-x-1/2
              -translate-y-1/2 rounded-full
              bg-blue-500/[0.025]
              blur-[120px]
            "
          />
        </div>

        {/* Main Content */}
        <div
          className="
            relative mx-auto flex w-full
            flex-1 items-center
            box-border
            min-h-[calc(100svh-var(--navbar-height))]
            max-w-7xl
            px-5 py-6
            sm:px-8 sm:py-8
            lg:px-10 lg:py-5
            xl:px-12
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
              gap-7
              sm:gap-9
              lg:grid-cols-12
              lg:gap-10
              xl:gap-14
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
                  mt-4
                  text-[2rem]
                  font-semibold
                  leading-[1.15]
                  tracking-[-0.045em]
                  text-strong
                  sm:mt-5
                  sm:text-4xl
                  md:text-5xl
                  lg:text-[3.15rem]
                  xl:text-[3.65rem]
                "
              >
                I'm{" "}
                <span
                  className="
                    bg-gradient-to-r
                    from-blue-500
                    to-indigo-500
                    bg-clip-text
                    text-transparent
                  "
                >
                  Mehedi Robi
                </span>
                <span className="text-accent">.</span>
              </m.h1>

              {/* Typewriter Role */}
              <AnimatedRole />

              {/* Description */}
              <m.p
                variants={fadeUp}
                className="
                  mt-4 max-w-xl
                  text-pretty
                  text-sm leading-7
                  text-primary
                  sm:mt-5
                  sm:text-[15px]
                  sm:leading-7
                  lg:max-w-[580px]
                  xl:text-base
                  xl:leading-8
                "
              >
                {HERO.description}
              </m.p>

              {/* Social Links */}
              <SocialLinks />
            </div>

            {/* Right Profile Image */}
            <div
              className="
                order-1 flex
                justify-center
                lg:order-2
                lg:col-span-5
                lg:justify-end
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

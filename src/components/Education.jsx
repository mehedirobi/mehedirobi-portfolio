import { useId } from "react";
import {
  MotionConfig,
  m,
  useReducedMotion,
} from "framer-motion";

import { HiOutlineAcademicCap } from "react-icons/hi2";
import {
  FiCalendar,
  FiMapPin,
  FiBookOpen,
  FiArrowUpRight,
} from "react-icons/fi";

import { Card, Section } from "./UI";

// --------------------------------------------------
// Content
// --------------------------------------------------

const EDUCATION = {
  degree: "Diploma in Computer Science & Technology",
  shortDegree: "Computer Science & Technology (CST)",
  institution:
    "Ahsanullah Institute of Technical & Vocational Education & Training (AITVET)",
  location: "Dhaka, Bangladesh",
  graduation: "Expected Graduation: 2027",
  status: "Currently Studying",
  level: "Diploma",
};

// --------------------------------------------------
// Animation
// --------------------------------------------------

const EASE = [0.22, 1, 0.36, 1];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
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

// --------------------------------------------------
// Section Header
// --------------------------------------------------

function SectionHeader() {
  return (
    <m.header
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
    >
      <m.p
        variants={fadeUp}
        className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent"
      >
        Academic Background
      </m.p>

      <m.h2
        id="education-heading"
        variants={fadeUp}
        className="text-balance text-section font-bold tracking-tight text-strong"
      >
        Education
      </m.h2>

      <m.p
        variants={fadeUp}
        className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-7 text-muted sm:text-base sm:leading-8"
      >
        Building a strong foundation in computer science,
        programming, and software development.
      </m.p>
    </m.header>
  );
}

// --------------------------------------------------
// Meta Item
// --------------------------------------------------

function MetaItem({ icon: Icon, label, children }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-default bg-overlay/5 text-muted transition-colors duration-300 group-hover:border-accent/20 group-hover:text-accent"
      >
        <Icon className="h-4 w-4" />
      </span>

      <div className="min-w-0">
        <dt className="text-xs font-medium text-muted">
          {label}
        </dt>

        <dd className="mt-0.5 text-sm font-medium text-primary">
          {children}
        </dd>
      </div>
    </div>
  );
}

// --------------------------------------------------
// Education Card
// --------------------------------------------------

function EducationCard() {
  const headingId = useId();

  return (
    <m.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      aria-labelledby={headingId}
    >
      <Card className="group relative overflow-hidden rounded-2xl border border-default bg-surface p-0 shadow-sm transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_18px_45px_-24px_rgba(59,130,246,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">

        {/* Top Accent */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
        />

        <div className="p-5 sm:p-7 md:p-8">

          {/* Main Content */}
          <div className="flex flex-col gap-5 sm:flex-row sm:gap-6">

            {/* Icon */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-accent transition-[transform,background-color] duration-300 group-hover:scale-105 group-hover:bg-accent/15 motion-reduce:transition-none sm:h-16 sm:w-16">
              <HiOutlineAcademicCap
                aria-hidden="true"
                className="h-7 w-7 sm:h-8 sm:w-8"
              />
            </div>

            {/* Details */}
            <div className="min-w-0 flex-1">

              {/* Labels */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
                  {EDUCATION.level}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {EDUCATION.status}
                </span>
              </div>

              {/* Degree */}
              <h3
                id={headingId}
                className="mt-4 text-balance text-xl font-bold leading-snug tracking-tight text-strong sm:text-2xl"
              >
                {EDUCATION.degree}
              </h3>

              {/* Institution */}
              <div className="mt-3 flex items-start gap-2.5">
                <FiBookOpen
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-muted"
                />

                <p className="text-pretty text-sm leading-6 text-primary sm:text-base sm:leading-7">
                  {EDUCATION.institution}
                </p>
              </div>

              {/* Divider */}
              <div
                aria-hidden="true"
                className="my-6 h-px bg-default"
              />

              {/* Metadata */}
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <MetaItem
                  icon={FiMapPin}
                  label="Location"
                >
                  {EDUCATION.location}
                </MetaItem>

                <MetaItem
                  icon={FiCalendar}
                  label="Expected Graduation"
                >
                  2027
                </MetaItem>
              </dl>
            </div>
          </div>
        </div>
      </Card>
    </m.article>
  );
}

// --------------------------------------------------
// Main Education Section
// --------------------------------------------------

export default function Education({ id = "education" }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <Section
        id={id}
        aria-labelledby="education-heading"
        background="bg-canvas-alt"
      >
        <div className="mx-auto max-w-3xl">
          <SectionHeader />

          <EducationCard />
        </div>
      </Section>
    </MotionConfig>
  );
}
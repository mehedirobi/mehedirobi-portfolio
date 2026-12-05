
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
} from "react-icons/fi";

import { Card, Section } from "./UI";

// Content
const EDUCATION = {
  degree: "Diploma in Computer Science & Technology",
  institution:
    "Ahsanullah Institute of Technical & Vocational Education & Training (AITVET)",
  location: "Dhaka, Bangladesh",
  graduation: "2027",
  status: "Currently Studying",
  level: "Diploma",
};

// Animation
const EASE = [0.22, 1, 0.36, 1];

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
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE,
    },
  },
};

// Section Header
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
        className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent"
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

// Metadata Item
function MetaItem({ icon: Icon, label, value }) {
  return (
    <div className="group/meta flex min-w-0 items-start gap-3">
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-default bg-overlay/5 text-muted transition-all duration-300 group-hover/meta:border-accent/25 group-hover/meta:bg-accent/10 group-hover/meta:text-accent motion-reduce:transition-none"
      >
        <Icon className="h-[17px] w-[17px]" />
      </span>

      <div className="min-w-0 pt-0.5">
        <dt className="text-xs font-medium text-muted">
          {label}
        </dt>

        <dd className="mt-1 text-sm font-medium leading-6 text-primary">
          {value}
        </dd>
      </div>
    </div>
  );
}

// Education Card
function EducationCard({ reduceMotion }) {
  const headingId = useId();

  const cardVariants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      }
    : fadeUp;

  return (
    <m.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      aria-labelledby={headingId}
      className="w-full"
    >
      <Card className="group relative overflow-hidden rounded-2xl border border-default bg-surface p-0 shadow-sm transition-[transform,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_20px_55px_-30px_rgba(59,130,246,0.35)] motion-reduce:transform-none motion-reduce:transition-none">
        {/* Top Accent */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent via-indigo-400/70 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
        />

        {/* Subtle Background Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-accent/[0.035] blur-3xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
        />

        <div className="relative p-5 sm:p-7 md:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:gap-6">
            {/* Education Icon */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/15 bg-accent/10 text-accent transition-all duration-500 ease-out group-hover:rotate-[-4deg] group-hover:scale-105 group-hover:border-accent/30 group-hover:bg-accent/15 motion-reduce:transition-none sm:h-16 sm:w-16">
              <HiOutlineAcademicCap
                aria-hidden="true"
                className="h-7 w-7 sm:h-8 sm:w-8"
              />
            </div>

            {/* Education Details */}
            <div className="min-w-0 flex-1">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent sm:text-[11px]">
                  {EDUCATION.level}
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.08] px-3 py-1 text-[10px] font-medium text-emerald-500 sm:text-[11px]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {EDUCATION.status}
                </span>
              </div>

              {/* Degree */}
              <h3
                id={headingId}
                className="mt-4 text-balance text-xl font-bold leading-snug tracking-tight text-strong transition-colors duration-300 group-hover:text-accent sm:text-2xl"
              >
                {EDUCATION.degree}
              </h3>

              {/* Institution */}
              <div className="mt-3 flex items-start gap-2.5">
                <FiBookOpen
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-muted"
                />

                <p className="max-w-2xl text-pretty text-sm leading-6 text-primary sm:text-base sm:leading-7">
                  {EDUCATION.institution}
                </p>
              </div>

              {/* Divider */}
              <div
                aria-hidden="true"
                className="my-6 h-px bg-default"
              />

              {/* Metadata */}
              <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                <MetaItem
                  icon={FiMapPin}
                  label="Location"
                  value={EDUCATION.location}
                />

                <MetaItem
                  icon={FiCalendar}
                  label="Expected Graduation"
                  value={EDUCATION.graduation}
                />
              </dl>
            </div>
          </div>

          {/* Bottom Technical Detail */}
          <div className="mt-7 flex items-center justify-between border-t border-default pt-4">
            <span className="font-mono text-[10px] tracking-wide text-muted sm:text-xs">
              ACADEMIC / 01
            </span>

            <span className="font-mono text-[10px] text-muted sm:text-xs">
              CST — 2027
            </span>
          </div>
        </div>
      </Card>
    </m.article>
  );
}

// Main Education Section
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

          <EducationCard reduceMotion={shouldReduceMotion} />
        </div>
      </Section>
    </MotionConfig>
  );
}

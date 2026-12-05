
import { MotionConfig, m } from "framer-motion";
import { TbLayoutDashboard } from "react-icons/tb";
import { HiOutlineServerStack } from "react-icons/hi2";
import {
  FiCode,
  FiDatabase,
  FiKey,
  FiLayers,
  FiLink,
  FiMonitor,
  FiRefreshCw,
  FiShield,
  FiTool,
  FiUsers,
} from "react-icons/fi";

import {
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { FaCss3Alt } from "react-icons/fa";
import { Section } from "./UI";

// --------------------------------------------------
// Content
// --------------------------------------------------

const BRAND_DARK = "text-slate-700 dark:text-slate-200";
const CONCEPT = "text-accent";

const SKILLS = [
  {
    title: "Programming Languages",
    description: "Writing clean, structured code and building the foundation of web applications.",
    icon: FiCode,
    number: "01",
    skills: [
      { label: "JavaScript (ES6+)", icon: SiJavascript, color: "text-yellow-500" },
      { label: "HTML5", icon: SiHtml5, color: "text-orange-600" },
      { label: "CSS3", icon: FaCss3Alt, color: "text-blue-600" },
    ],
  },
  {
    title: "Frontend Development",
    description: "Creating responsive interfaces and interactive user experiences.",
    icon: TbLayoutDashboard,
    number: "02",
    skills: [
      { label: "React.js", icon: SiReact, color: "text-cyan-500" },
      { label: "Next.js (Basic)", icon: SiNextdotjs, color: BRAND_DARK },
      { label: "Tailwind CSS", icon: SiTailwindcss, color: "text-sky-500" },
      { label: "Responsive Design", icon: FiMonitor, color: CONCEPT },
    ],
  },
  {
    title: "Backend Development",
    description: "Building server-side functionality and integrating RESTful services.",
    icon: HiOutlineServerStack,
    number: "03",
    skills: [
      { label: "Node.js", icon: SiNodedotjs, color: "text-green-600" },
      { label: "Express.js", icon: SiExpress, color: BRAND_DARK },
      { label: "RESTful APIs", icon: FiLink, color: CONCEPT },
    ],
  },
  {
    title: "Database & Authentication",
    description: "Managing application data and implementing authentication workflows.",
    icon: FiDatabase,
    number: "04",
    skills: [
      { label: "MongoDB", icon: SiMongodb, color: "text-emerald-500" },
      { label: "Firebase Authentication", icon: SiFirebase, color: "text-amber-500" },
    ],
  },
  {
    title: "Developer Tools",
    description: "Using development tools, version control and deployment platforms.",
    icon: FiTool,
    number: "05",
    skills: [
      { label: "Git", icon: SiGit, color: "text-orange-600" },
      { label: "GitHub", icon: SiGithub, color: BRAND_DARK },
      { label: "VS Code", icon: VscVscode, color: "text-blue-500" },
      { label: "Netlify", icon: SiNetlify, color: "text-teal-500" },
      { label: "Vercel", icon: SiVercel, color: BRAND_DARK },
    ],
  },
  {
    title: "Core Technical Concepts",
    description: "Applying practical engineering concepts to develop maintainable applications.",
    icon: FiLayers,
    number: "06",
    skills: [
      { label: "REST API Integration", icon: FiRefreshCw, color: CONCEPT },
      { label: "Authentication & Authorization", icon: FiKey, color: CONCEPT },
      { label: "Role-Based Access Control", icon: FiShield, color: CONCEPT },
      { label: "CRUD Operations", icon: FiUsers, color: CONCEPT },
      { label: "Full-Stack Development", icon: FiLayers, color: CONCEPT },
    ],
  },
];

// --------------------------------------------------
// Animation
// --------------------------------------------------

const EASE = [0.22, 1, 0.36, 1];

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

const headerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: (index % 3) * 0.08,
      ease: EASE,
    },
  }),
};

// --------------------------------------------------
// Skill Chip
// --------------------------------------------------

function SkillChip({ label, icon: Icon, color }) {
  return (
    <li>
      <span className="group/chip inline-flex select-none items-center gap-2 rounded-lg border border-default/80 bg-canvas/70 px-3 py-2 text-[12px] font-medium tracking-wide text-primary transition-all duration-200 hover:border-accent/40 hover:bg-accent/5 hover:text-strong motion-reduce:transition-none sm:text-[13px]">
        <Icon
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover/chip:scale-110 ${color}`}
        />
        <span>{label}</span>
      </span>
    </li>
  );
}

// --------------------------------------------------
// Skill Card
// --------------------------------------------------

function SkillCard({ item, index }) {
  const Icon = item.icon;
  const headingId = `skill-category-${item.number}`;

  return (
    <m.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      aria-labelledby={headingId}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-default bg-surface p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_16px_40px_-20px_rgba(59,130,246,0.28)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6"
    >
      {/* Top accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-transparent transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
      />

      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-accent/10 text-accent transition-all duration-300 group-hover:border-accent/30 group-hover:bg-accent group-hover:text-white">
            <Icon aria-hidden="true" className="h-5 w-5" />
          </div>

          <div className="min-w-0 pt-0.5">
            <h3
              id={headingId}
              className="text-[15px] font-semibold tracking-tight text-strong sm:text-base"
            >
              {item.title}
            </h3>

            <p className="mt-1.5 text-[13px] leading-5 text-muted">
              {item.description}
            </p>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="shrink-0 font-mono text-xs font-medium text-muted/50 transition-colors duration-300 group-hover:text-accent"
        >
          {item.number}
        </span>
      </div>

      {/* Divider */}
      <div
        aria-hidden="true"
        className="my-5 h-px bg-gradient-to-r from-default via-default/60 to-transparent"
      />

      {/* Skills */}
      <ul
        aria-label={`${item.title} technologies`}
        className="mt-auto flex flex-wrap gap-2"
      >
        {item.skills.map((skill) => (
          <SkillChip key={skill.label} {...skill} />
        ))}
      </ul>
    </m.article>
  );
}

// --------------------------------------------------
// Main Skills Section
// --------------------------------------------------

export default function Skills({ id = "skills" }) {
  return (
    <MotionConfig reducedMotion="user">
      <Section
        id={id}
        aria-labelledby="skills-heading"
        background="bg-canvas-alt"
      >
        <div className="mx-auto max-w-6xl">

          {/* Section Header */}
          <m.header
            variants={headerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
          >
            <m.p
              variants={fadeUp}
              className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent"
            >
              <span
                aria-hidden="true"
                className="h-px w-5 bg-accent"
              />
              Technical Expertise
              <span
                aria-hidden="true"
                className="h-px w-5 bg-accent"
              />
            </m.p>

            <m.h2
              id="skills-heading"
              variants={fadeUp}
              className="text-balance text-section font-bold tracking-tight text-strong"
            >
              Skills &amp; Technologies
            </m.h2>

            <m.p
              variants={fadeUp}
              className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-7 text-muted sm:text-base sm:leading-8"
            >
              Technologies, tools and technical concepts I use to build
              modern, responsive and user-focused web applications.
            </m.p>
          </m.header>

          {/* Skills Grid */}
          <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {SKILLS.map((item, index) => (
              <SkillCard
                key={item.number}
                item={item}
                index={index}
              />
            ))}
          </div>

          {/* Bottom Note */}
          <m.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="mt-9 text-center font-mono text-xs tracking-wide text-muted/70 sm:mt-11"
          >
            <span className="text-accent">{"<"}</span>
            Always learning. Always building.
            <span className="text-accent">{"/>"}</span>
          </m.p>

        </div>
      </Section>
    </MotionConfig>
  );
}

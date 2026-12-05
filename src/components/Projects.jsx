import { useId, useState } from "react";
import { AnimatePresence, MotionConfig, m } from "framer-motion";

import { FaGithub } from "react-icons/fa";
import {
  FiArrowDown,
  FiArrowUp,
  FiCode,
  FiExternalLink,
} from "react-icons/fi";

import {
  SiExpress,
  SiFirebase,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiStripe,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

import { projectData } from "../data/projectData";
import { Section, Card, OptimizedImage } from "./UI";

// Configuration
const INITIAL_PROJECTS = 3;
const MAX_TECH_TAGS = 5;

const EASE = [0.22, 1, 0.36, 1];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950";

// Technology Icons
const BRAND_DARK = "text-slate-800 dark:text-slate-200";

const TECH_ICONS = {
  javascript: [SiJavascript, "text-yellow-500"],
  html: [SiHtml5, "text-orange-600"],
  html5: [SiHtml5, "text-orange-600"],
  css: [FaCss3Alt, "text-blue-600"],
  css3: [FaCss3Alt, "text-blue-600"],

  react: [SiReact, "text-cyan-500"],
  reactjs: [SiReact, "text-cyan-500"],

  nextjs: [SiNextdotjs, BRAND_DARK],
  vite: [SiVite, "text-violet-500"],

  tailwind: [SiTailwindcss, "text-sky-500"],
  tailwindcss: [SiTailwindcss, "text-sky-500"],

  node: [SiNodedotjs, "text-green-600"],
  nodejs: [SiNodedotjs, "text-green-600"],

  express: [SiExpress, BRAND_DARK],
  expressjs: [SiExpress, BRAND_DARK],

  mongodb: [SiMongodb, "text-emerald-500"],

  firebase: [SiFirebase, "text-amber-500"],
  firebaseauth: [SiFirebase, "text-amber-500"],
  firebaseauthentication: [SiFirebase, "text-amber-500"],

  jwt: [SiJsonwebtokens, "text-fuchsia-500"],
  stripe: [SiStripe, "text-indigo-500"],
};

const normalizeTech = (value) =>
  String(value).toLowerCase().replace(/[^a-z0-9]/g, "");

const formatCategory = (value = "") =>
  value
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

// Animation Variants
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE,
    },
  },
};

const headerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      delay: (index % 3) * 0.065,
      ease: EASE,
    },
  }),
};

// Section Header
function SectionHeader() {
  return (
    <m.header
      variants={headerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      className="mx-auto mb-8 max-w-2xl text-center sm:mb-10"
    >
      <m.p
        variants={fadeUp}
        className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent"
      >
        <span className="h-px w-5 bg-accent" />
        Selected Work
        <span className="h-px w-5 bg-accent" />
      </m.p>

      <m.h2
        id="projects-heading"
        variants={fadeUp}
        className="text-section font-bold tracking-tight text-strong"
      >
        Featured Projects
      </m.h2>

      <m.p
        variants={fadeUp}
        className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted sm:text-[15px] sm:leading-7"
      >
        A selection of applications built with modern
        technologies, thoughtful design, and practical
        problem-solving.
      </m.p>
    </m.header>
  );
}

// Technology Tag
function TechTag({ label }) {
  const match = TECH_ICONS[normalizeTech(label)];

  const Icon = match?.[0];
  const color = match?.[1];

  return (
    <li>
      <span className="inline-flex items-center gap-1.5 rounded-md border border-default/80 bg-canvas/60 px-2 py-1.5 text-[10px] font-medium leading-none text-muted transition-colors duration-200 hover:border-accent/30 hover:bg-accent/5 hover:text-primary sm:text-[11px]">
        {Icon && (
          <Icon
            aria-hidden="true"
            className={`h-3 w-3 shrink-0 ${color}`}
          />
        )}
        {label}
      </span>
    </li>
  );
}

// Project Preview
function ProjectPreview({ project, imageFailed, onImageError }) {
  const hasImage = project.image && !imageFailed;

  return (
    <div className="group/preview relative aspect-[16/9] overflow-hidden bg-canvas-alt">
      {hasImage ? (
        <OptimizedImage
          src={project.image}
          srcSet={project.imageSrcSet || undefined}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 384px"
          alt={`${project.name} project preview`}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
          onError={onImageError}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover/preview:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/preview:scale-100"
        />
      ) : (
        <div className="relative flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-transparent">
          <div className="absolute h-32 w-32 rounded-full bg-accent/10 blur-3xl" />

          <FiCode
            aria-hidden="true"
            className="relative h-8 w-8 text-accent"
          />

          <span className="relative text-sm font-semibold text-strong">
            {project.name}
          </span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-50 transition-opacity duration-300 group-hover/preview:opacity-90"
      />

      {project.category && (
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-slate-950/75 px-2.5 py-1.5 text-[10px] font-semibold tracking-wide text-white shadow-sm backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          {formatCategory(project.category)}
        </span>
      )}

      {project.featured && (
        <span className="absolute right-3 top-3 rounded-md border border-white/15 bg-slate-950/65 px-2 py-1.5 text-[10px] font-medium text-white/90 backdrop-blur-md">
          Featured
        </span>
      )}
    </div>
  );
}

// Project Action
function ProjectAction({
  href,
  icon: Icon,
  label,
  variant = "secondary",
  children,
}) {
  const isPrimary = variant === "primary";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      title={label}
      className={`
        group/action flex h-9 w-full min-w-0 items-center
        justify-center gap-1.5 rounded-lg px-2
        text-[11px] font-semibold transition-all duration-200
        active:scale-[0.97] motion-reduce:transition-none
        sm:h-9 sm:px-3 sm:text-xs
        ${FOCUS_RING}
        ${
          isPrimary
            ? "border border-blue-500/20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-md"
            : "border border-default bg-canvas/70 text-primary hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/5 hover:text-accent hover:shadow-sm"
        }
      `}
    >
      <Icon
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/action:scale-110"
      />

      <span className="truncate">{children}</span>

      {isPrimary && (
        <FiExternalLink
          aria-hidden="true"
          className="h-3 w-3 shrink-0 opacity-70 transition-transform duration-200 group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5"
        />
      )}
    </a>
  );
}

// Project Card
function ProjectCard({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false);
  const headingId = useId();

  const tech = Array.isArray(project.tech) ? project.tech : [];
  const links = project.links ?? {};

  const liveUrl = links.live;
  const clientUrl = links.client ?? links.github;
  const serverUrl = links.server;

  const category = project.category
    ?.toLowerCase()
    .replace(/[\s_-]/g, "");

  const isFullStack =
    category === "fullstack" || Boolean(serverUrl);

  const actions = [
    liveUrl && {
      href: liveUrl,
      label: `View ${project.name} live demo`,
      text: "Live Demo",
      icon: FiExternalLink,
      variant: "primary",
      type: "live",
    },
    clientUrl && {
      href: clientUrl,
      label: `View ${project.name} client repository`,
      text: isFullStack ? "Client" : "GitHub",
      icon: FaGithub,
      variant: "secondary",
      type: "repo",
    },
    isFullStack &&
      serverUrl && {
        href: serverUrl,
        label: `View ${project.name} server repository`,
        text: "Server",
        icon: FaGithub,
        variant: "secondary",
        type: "repo",
      },
  ].filter(Boolean);

  const visibleTech = tech.slice(0, MAX_TECH_TAGS);
  const hiddenTechCount = Math.max(0, tech.length - MAX_TECH_TAGS);

  const hasThreeActions = actions.length === 3;
  const hasOneAction = actions.length === 1;

  return (
    <m.article
      layout
      variants={cardVariants}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      aria-labelledby={headingId}
      className="group h-full min-w-0"
    >
      <Card
        className="
          relative flex h-full min-w-0 flex-col overflow-hidden
          rounded-xl border border-default bg-surface p-0
          shadow-sm transition-[transform,border-color,box-shadow]
          duration-300 ease-out
          hover:-translate-y-1 hover:border-accent/40
          hover:shadow-[0_16px_36px_-18px_rgba(37,99,235,0.3)]
          motion-reduce:transition-none
          motion-reduce:hover:translate-y-0
        "
      >
        {/* Accent line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-transparent transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
        />

        {/* Preview */}
        <ProjectPreview
          project={project}
          imageFailed={imageFailed}
          onImageError={() => setImageFailed(true)}
        />

        {/* Content */}
        <div className="flex flex-1 flex-col p-4 sm:p-[18px]">
          <div>
            <h3
              id={headingId}
              className="text-base font-semibold tracking-tight text-strong transition-colors duration-200 group-hover:text-accent"
            >
              {project.name}
            </h3>

            <p className="mt-1.5 line-clamp-2 text-xs leading-[1.7] text-muted sm:text-[13px]">
              {project.description}
            </p>
          </div>

          {/* Tech Stack */}
          {visibleTech.length > 0 && (
            <div className="mt-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-px w-4 bg-accent/60" />
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-muted/70">
                  Tech Stack
                </span>
              </div>

              <ul
                aria-label={`${project.name} technologies`}
                className="flex flex-wrap gap-1.5"
              >
                {visibleTech.map((item, i) => (
                  <TechTag key={`${item}-${i}`} label={item} />
                ))}

                {hiddenTechCount > 0 && (
                  <li
                    title={tech.slice(MAX_TECH_TAGS).join(", ")}
                    className="inline-flex items-center rounded-md border border-default/70 bg-canvas/50 px-2 py-1.5 font-mono text-[10px] font-medium text-muted"
                  >
                    +{hiddenTechCount}
                  </li>
                )}
              </ul>
            </div>
          )}

          {/* Actions */}
          {actions.length > 0 && (
            <div className="mt-auto pt-5">
              <div className="mb-3 border-t border-default" />

              <div className="grid grid-cols-2 gap-2">
                {actions.map((action) => (
                  <div
                    key={action.text}
                    className={
                      hasOneAction ||
                      (hasThreeActions && action.type === "live")
                        ? "col-span-2 min-w-0"
                        : "col-span-1 min-w-0"
                    }
                  >
                    <ProjectAction
                      href={action.href}
                      icon={action.icon}
                      label={action.label}
                      variant={action.variant}
                    >
                      {action.text}
                    </ProjectAction>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </m.article>
  );
}

// Show All Button
function ShowAllButton({ showAll, onClick, total }) {
  return (
    <div className="mt-9 flex flex-col items-center gap-2.5 sm:mt-10">
      <button
        type="button"
        onClick={onClick}
        aria-expanded={showAll}
        aria-controls="projects-grid"
        className={`
          group inline-flex h-10 items-center justify-center
          gap-2 rounded-lg border border-default bg-surface
          px-5 text-xs font-semibold text-primary shadow-sm
          transition-all duration-200
          hover:-translate-y-0.5 hover:border-accent/40
          hover:bg-accent/5 hover:text-accent hover:shadow-md
          active:translate-y-0 active:scale-[0.98]
          motion-reduce:transition-none
          ${FOCUS_RING}
        `}
      >
        {showAll ? "Show Less" : "Explore All Projects"}

        {showAll ? (
          <FiArrowUp
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
          />
        ) : (
          <FiArrowDown
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
          />
        )}
      </button>

      <span className="font-mono text-[10px] tracking-wide text-muted/70">
        {showAll ? total : INITIAL_PROJECTS} / {total} PROJECTS
      </span>
    </div>
  );
}

// Main Projects Section
export default function Projects({ id = "projects" }) {
  const [showAll, setShowAll] = useState(false);

  const projects = Array.isArray(projectData) ? projectData : [];

  const hasMore = projects.length > INITIAL_PROJECTS;

  const visibleProjects = showAll
    ? projects
    : projects.slice(0, INITIAL_PROJECTS);

  return (
    <MotionConfig reducedMotion="user">
      <Section
        id={id}
        aria-labelledby="projects-heading"
        background="bg-canvas"
      >
        <div className="mx-auto max-w-6xl">
          <SectionHeader />

          {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <FiCode className="mb-3 h-8 w-8 text-muted/50" />

              <p className="text-sm font-medium text-strong">
                No projects available
              </p>

              <p className="mt-1 text-xs text-muted">
                Please check your project data.
              </p>
            </div>
          ) : (
            <m.div
              layout
              id="projects-grid"
              className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id ?? project.name ?? index}
                    project={project}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </m.div>
          )}

          {hasMore && (
            <ShowAllButton
              showAll={showAll}
              onClick={() => setShowAll((current) => !current)}
              total={projects.length}
            />
          )}

          <p
            className="sr-only"
            aria-live="polite"
            aria-atomic="true"
          >
            Showing {visibleProjects.length} of {projects.length} projects.
          </p>
        </div>
      </Section>
    </MotionConfig>
  );
}

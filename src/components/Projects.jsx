import { useId, useState } from "react";
import { MotionConfig, m } from "framer-motion";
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
const MAX_TECH_TAGS = 6;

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

// Animations
const headerVariants = {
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

// Shared Action Styles
const ACTION_BASE =
  "group relative inline-flex h-10 min-w-0 items-center justify-center gap-2 overflow-hidden rounded-xl px-3 text-[13px] font-semibold " +
  "transition-all duration-200 ease-out " +
  "active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 " +
  FOCUS_RING;

const ACTION_PRIMARY =
  `${ACTION_BASE} w-full border border-blue-500/20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white ` +
  "shadow-[0_4px_14px_-5px_rgba(37,99,235,0.45)] " +
  "hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_8px_20px_-5px_rgba(37,99,235,0.45)]";

const ACTION_SECONDARY =
  `${ACTION_BASE} w-full border border-default bg-canvas/70 text-primary ` +
  "hover:border-accent/40 hover:bg-accent/5 hover:text-accent";

// Section Header
function SectionHeader() {
  return (
    <m.header
      variants={headerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
    >
      <m.p
        variants={fadeUp}
        className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent"
      >
        <span aria-hidden="true" className="h-px w-5 bg-accent" />
        Selected Work
        <span aria-hidden="true" className="h-px w-5 bg-accent" />
      </m.p>

      <m.h2
        id="projects-heading"
        variants={fadeUp}
        className="text-balance text-section font-bold tracking-tight text-strong"
      >
        Featured Projects
      </m.h2>

      <m.p
        variants={fadeUp}
        className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-7 text-muted sm:text-base sm:leading-8"
      >
        A collection of projects where I turn ideas into functional
        applications through clean code, thoughtful design and
        practical problem-solving.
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
      <span className="inline-flex select-none items-center gap-1.5 rounded-lg border border-default/80 bg-canvas/70 px-2.5 py-1.5 text-[11px] font-medium leading-none text-muted transition-colors duration-200 hover:border-accent/30 hover:bg-accent/5 hover:text-primary sm:text-xs">
        {Icon && (
          <Icon
            aria-hidden="true"
            className={`h-3.5 w-3.5 shrink-0 ${color}`}
          />
        )}
        {label}
      </span>
    </li>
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
      className={isPrimary ? ACTION_PRIMARY : ACTION_SECONDARY}
    >
      <Icon
        aria-hidden="true"
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
      />

      <span className="truncate">{children}</span>

      {isPrimary && (
        <FiExternalLink
          aria-hidden="true"
          className="ml-auto h-3.5 w-3.5 shrink-0 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </a>
  );
}

// Project Preview
function ProjectPreview({ project, imageFailed, onImageError }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-default bg-canvas-alt">
      {project.image && !imageFailed ? (
        <OptimizedImage
          src={project.image}
          srcSet={project.imageSrcSet}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 384px"
          alt={`${project.name} project screenshot`}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
          onError={onImageError}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <div
          aria-hidden="true"
          className="relative flex h-full flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-transparent"
        >
          <div className="absolute h-36 w-36 rounded-full bg-accent/10 blur-3xl" />

          <FiCode className="relative h-9 w-9 text-accent" />

          <span className="relative px-6 text-center text-base font-semibold tracking-tight text-strong">
            {project.name}
          </span>
        </div>
      )}

      {/* Image overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Category badge */}
      {project.category && (
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-slate-950/75 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white shadow-lg backdrop-blur-md">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-blue-400"
          />
          {project.category}
        </span>
      )}

      {/* Preview indicator */}
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-3 rounded-md border border-white/15 bg-slate-950/60 px-2 py-1 font-mono text-[10px] tracking-wide text-white/90 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
      >
        PROJECT PREVIEW
      </span>
    </div>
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
    .replace(/[\s-]/g, "");

  const isFullStack =
    category === "fullstack" || Boolean(serverUrl);

  const repos = [
    clientUrl && {
      href: clientUrl,
      label: `View ${project.name} client repository`,
      text: isFullStack ? "Client" : "GitHub",
    },

    isFullStack &&
      serverUrl && {
        href: serverUrl,
        label: `View ${project.name} server repository`,
        text: "Server",
      },
  ].filter(Boolean);

  const hasActions = Boolean(liveUrl) || repos.length > 0;

  const visibleTech = tech.slice(0, MAX_TECH_TAGS);
  const hiddenTechCount = Math.max(
    0,
    tech.length - MAX_TECH_TAGS
  );

  return (
    <m.article
      variants={cardVariants}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      aria-labelledby={headingId}
      className="h-full min-w-0"
    >
      <Card className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-default bg-surface p-0 shadow-sm transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_45px_-20px_rgba(37,99,235,0.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">

        {/* Top accent */}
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

        {/* Project Content */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">

          {/* Title and Description */}
          <div>
            <h3
              id={headingId}
              className="text-[17px] font-semibold tracking-tight text-strong transition-colors duration-200 group-hover:text-accent sm:text-lg"
            >
              {project.name}
            </h3>

            <p className="mt-2 line-clamp-3 text-[13px] leading-6 text-muted sm:text-sm">
              {project.description}
            </p>
          </div>

          {/* Technologies */}
          {tech.length > 0 && (
            <div className="mt-5">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-muted/70">
                  Built With
                </span>

                <span className="font-mono text-[10px] text-muted/60">
                  {String(tech.length).padStart(2, "0")} Tech
                </span>
              </div>

              <ul
                aria-label={`${project.name} technologies`}
                className="flex flex-wrap gap-1.5"
              >
                {visibleTech.map((item, i) => (
                  <TechTag
                    key={`${item}-${i}`}
                    label={item}
                  />
                ))}

                {hiddenTechCount > 0 && (
                  <li
                    title={tech.slice(MAX_TECH_TAGS).join(", ")}
                    aria-label={`${hiddenTechCount} more technologies: ${tech.slice(MAX_TECH_TAGS).join(", ")}`}
                    className="inline-flex items-center rounded-lg px-2 py-1.5 font-mono text-[11px] font-medium text-muted"
                  >
                    +{hiddenTechCount}
                  </li>
                )}
              </ul>
            </div>
          )}

          {/* Actions */}
          {hasActions && (
            <div className="mt-auto pt-6">
              <div className="space-y-2.5 border-t border-default pt-5">

                {liveUrl && (
                  <ProjectAction
                    href={liveUrl}
                    icon={FiExternalLink}
                    variant="primary"
                    label={`View ${project.name} live demo`}
                  >
                    Live Demo
                  </ProjectAction>
                )}

                {repos.length > 0 && (
                  <div
                    className={`grid gap-2 ${
                      repos.length > 1
                        ? "grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                    {repos.map((repo) => (
                      <ProjectAction
                        key={repo.text}
                        href={repo.href}
                        icon={FaGithub}
                        label={repo.label}
                      >
                        {repo.text}
                      </ProjectAction>
                    ))}
                  </div>
                )}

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
    <div className="mt-10 flex flex-col items-center gap-3 sm:mt-12">
      <button
        type="button"
        onClick={onClick}
        aria-expanded={showAll}
        aria-controls="projects-grid"
        className={`group inline-flex h-11 items-center justify-center gap-2.5 rounded-xl border border-default bg-surface px-6 text-sm font-semibold text-primary shadow-sm transition-all duration-200 hover:border-accent/40 hover:bg-accent/5 hover:text-accent hover:shadow-md active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 ${FOCUS_RING}`}
      >
        {showAll ? "Show Less" : "Explore All Projects"}

        {showAll ? (
          <FiArrowUp
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
          />
        ) : (
          <FiArrowDown
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
          />
        )}
      </button>

      <span className="font-mono text-[11px] tracking-wide text-muted/70">
        {showAll ? total : INITIAL_PROJECTS} / {total} PROJECTS
      </span>
    </div>
  );
}

// Main Projects Section
export default function Projects({ id = "projects" }) {
  const [showAll, setShowAll] = useState(false);

  const projects = Array.isArray(projectData)
    ? projectData
    : [];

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

          {/* Header */}
          <SectionHeader />

          {/* Project Grid */}
          {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <FiCode
                aria-hidden="true"
                className="mb-4 h-9 w-9 text-muted/50"
              />

              <p className="text-sm font-medium text-strong">
                No projects available
              </p>

              <p className="mt-1 text-xs text-muted">
                Please check your project data.
              </p>
            </div>
          ) : (
            <div
              id="projects-grid"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
            >
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id ?? project.name ?? index}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          )}

          {/* Show All */}
          {hasMore && (
            <ShowAllButton
              showAll={showAll}
              onClick={() => setShowAll((current) => !current)}
              total={projects.length}
            />
          )}

          {/* Screen Reader Status */}
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            Showing {visibleProjects.length} of {projects.length} projects.
          </p>

        </div>
      </Section>
    </MotionConfig>
  );
}


import { Suspense, lazy } from "react";
import { LazyMotion, MotionConfig, domMax } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import DeferredSection from "./components/DeferredSection";

// --------------------------------------------------
// Lazy loading utility
// --------------------------------------------------

function lazyWithPreload(factory) {
  let promise;

  const load = () => {
    if (!promise) {
      promise = factory().catch((error) => {
        promise = undefined;
        throw error;
      });
    }

    return promise;
  };

  const LazyComponent = lazy(load);

  LazyComponent.preload = load;

  return LazyComponent;
}

// --------------------------------------------------
// Code splitting
// --------------------------------------------------

// 404 page
const NotFound = lazy(() => import("./components/NotFound"));

// Below-the-fold sections
const Skills = lazyWithPreload(() => import("./components/Skills"));
const Projects = lazyWithPreload(() => import("./components/Projects"));
const Education = lazyWithPreload(() => import("./components/Education"));
const Contact = lazyWithPreload(() => import("./components/Contact"));

// --------------------------------------------------
// Page sections
// --------------------------------------------------

const SECTIONS = [
  {
    id: "skills",
    Component: Skills,
    minHeight: "min-h-[40rem]",
    background: "bg-canvas-alt",
  },
  {
    id: "projects",
    Component: Projects,
    minHeight: "min-h-[48rem]",
    background: "bg-canvas",
  },
  {
    id: "education",
    Component: Education,
    minHeight: "min-h-[22rem]",
    background: "bg-canvas-alt",
  },
  {
    id: "contact",
    Component: Contact,
    minHeight: "min-h-[32rem]",
    background: "bg-canvas",
  },
];

// --------------------------------------------------
// Routing helpers
// --------------------------------------------------

function isHomePath(pathname) {
  const normalizedPath = pathname.replace(/\/+$/, "");

  return (
    normalizedPath === "" ||
    normalizedPath === "/index.html"
  );
}

// --------------------------------------------------
// Fallback
// --------------------------------------------------

function PageFallback() {
  return (
    <div
      aria-hidden="true"
      className="min-h-dvh bg-canvas"
    />
  );
}

// --------------------------------------------------
// Portfolio
// --------------------------------------------------

function Portfolio() {
  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <div className="min-h-dvh bg-canvas text-strong antialiased">

          {/* Skip navigation */}
          <a
            href="#main-content"
            className="
              fixed left-4 top-4 z-[60]
              -translate-y-24
              rounded-full
              bg-blue-600 px-5 py-2.5
              text-sm font-semibold text-white
              shadow-lg
              transition-transform
              focus:translate-y-0
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-white
              focus-visible:ring-offset-2
              focus-visible:ring-offset-blue-700
              motion-reduce:transition-none
            "
          >
            Skip to main content
          </a>

          <Navbar />

          <main
            id="main-content"
            tabIndex={-1}
            className="focus:outline-none"
          >
            {/* ---------------------------------- */}
            {/* Home / Hero */}
            {/* ---------------------------------- */}

            <div
              id="home"
              className="scroll-mt-[105px]"
            >
              <Hero />
            </div>

            {/* ---------------------------------- */}
            {/* Deferred sections */}
            {/* ---------------------------------- */}

            {SECTIONS.map(
              ({ id, Component, minHeight, background }) => (
                <DeferredSection
                  key={id}
                  id={id}
                  Component={Component}
                  minHeight={minHeight}
                  background={background}
                />
              )
            )}
          </main>

          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

// --------------------------------------------------
// App
// --------------------------------------------------

export default function App() {
  const isHome = isHomePath(window.location.pathname);

  if (!isHome) {
    return (
      <Suspense fallback={<PageFallback />}>
        <NotFound />
      </Suspense>
    );
  }

  return <Portfolio />;
}

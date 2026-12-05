
import {
  Component as ReactComponent,
  Suspense,
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// --------------------------------------------------
// Constants
// --------------------------------------------------

const DEFAULT_ROOT_MARGIN = "600px 0px";
const NAVBAR_OFFSET = "scroll-mt-[105px]";

const FOCUS_RING = `
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-accent
  focus-visible:ring-offset-2
  focus-visible:ring-offset-white
  dark:focus-visible:ring-offset-slate-950
`;

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function isTargetedByHash(id) {
  if (!id || typeof window === "undefined") return false;

  return decodeURIComponent(window.location.hash.slice(1)) === id;
}

function prefersLessData() {
  return (
    typeof navigator !== "undefined" &&
    Boolean(navigator.connection?.saveData)
  );
}

// Schedule non-critical work when the browser is idle.
function scheduleIdle(callback) {
  let cancelled = false;
  let idleHandle;
  let timeoutHandle;

  const run = () => {
    if (cancelled) return;

    if ("requestIdleCallback" in window) {
      idleHandle = window.requestIdleCallback(
        () => {
          if (!cancelled) callback();
        },
        { timeout: 5000 }
      );
    } else {
      timeoutHandle = window.setTimeout(() => {
        if (!cancelled) callback();
      }, 2000);
    }
  };

  if (document.readyState === "complete") {
    run();
  } else {
    window.addEventListener("load", run, { once: true });
  }

  return () => {
    cancelled = true;

    window.removeEventListener("load", run);

    if (idleHandle !== undefined && "cancelIdleCallback" in window) {
      window.cancelIdleCallback(idleHandle);
    }

    if (timeoutHandle !== undefined) {
      window.clearTimeout(timeoutHandle);
    }
  };
}

// --------------------------------------------------
// Section Skeleton
// --------------------------------------------------

function SectionSkeleton() {
  const bar =
    "animate-pulse rounded-lg bg-surface-raised motion-reduce:animate-none";

  return (
    <div
      aria-hidden="true"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section heading placeholder */}
        <div className="mx-auto mb-10 flex max-w-2xl flex-col items-center gap-3 sm:mb-12">
          <div className={`h-3 w-28 ${bar}`} />

          <div className={`h-9 w-56 max-w-full ${bar}`} />

          <div className={`h-4 w-full max-w-md ${bar}`} />
        </div>

        {/* Content placeholder */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="
                h-44 animate-pulse
                rounded-2xl border border-default
                bg-surface
                motion-reduce:animate-none
              "
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------
// Section Error Boundary
// --------------------------------------------------

class SectionErrorBoundary extends ReactComponent {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error) {
    console.error(
      "[DeferredSection] Failed to render section:",
      error
    );
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        className="
          mx-auto flex max-w-6xl flex-col
          items-center gap-3 px-4 py-16
          text-center sm:px-6 sm:py-20
          lg:px-8 lg:py-24
        "
      >
        <p className="text-base font-semibold text-strong">
          This section couldn’t load.
        </p>

        <p className="max-w-md text-sm leading-6 text-muted">
          Check your internet connection and try again.
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className={`
            mt-2 inline-flex h-11
            items-center justify-center
            rounded-full border border-default
            bg-surface px-6
            text-sm font-semibold text-strong
            shadow-sm
            transition-colors duration-200
            hover:border-accent/40
            hover:bg-accent/10
            hover:text-accent
            ${FOCUS_RING}
          `}
        >
          Reload page
        </button>
      </div>
    );
  }
}

// --------------------------------------------------
// Ready Signal
// --------------------------------------------------

function ReadySignal({ onReady }) {
  useEffect(() => {
    onReady();
  }, [onReady]);

  return null;
}

// --------------------------------------------------
// Deferred Section
// --------------------------------------------------

function DeferredSection({
  id,
  Component,
  minHeight = "",
  background = "",
  rootMargin = DEFAULT_ROOT_MARGIN,
}) {
  const sectionRef = useRef(null);

  // Load immediately when:
  // 1. IntersectionObserver is unavailable.
  // 2. The current URL directly targets this section.
  const [isVisible, setIsVisible] = useState(
    () =>
      typeof IntersectionObserver === "undefined" ||
      isTargetedByHash(id)
  );

  const [isReady, setIsReady] = useState(false);

  // Stable callback to prevent unnecessary effect execution.
  const markReady = useCallback(() => {
    setIsReady(true);
  }, []);

  // ------------------------------------------------
  // Viewport-based loading and hash navigation
  // ------------------------------------------------

  useEffect(() => {
    const node = sectionRef.current;

    if (!node || isVisible) return undefined;

    const reveal = () => {
      setIsVisible(true);
    };

    // Start loading when the section approaches the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        const shouldReveal = entries.some(
          (entry) => entry.isIntersecting
        );

        if (shouldReveal) {
          reveal();
          observer.disconnect();
        }
      },
      {
        rootMargin,
        threshold: 0,
      }
    );

    observer.observe(node);

    // Support direct hash navigation and browser history.
    const handleNavigation = () => {
      if (isTargetedByHash(id)) {
        reveal();
      }
    };

    window.addEventListener("hashchange", handleNavigation);
    window.addEventListener("popstate", handleNavigation);

    return () => {
      observer.disconnect();

      window.removeEventListener("hashchange", handleNavigation);
      window.removeEventListener("popstate", handleNavigation);
    };
  }, [id, isVisible, rootMargin]);

  // ------------------------------------------------
  // Idle preloading
  // ------------------------------------------------

  useEffect(() => {
    if (
      isVisible ||
      !Component?.preload ||
      prefersLessData()
    ) {
      return undefined;
    }

    return scheduleIdle(() => {
      Component.preload().catch((error) => {
        // The component can still retry when it is rendered.
        console.warn(
          `[DeferredSection] Prefetch failed for "${id}":`,
          error
        );
      });
    });
  }, [Component, id, isVisible]);

  // ------------------------------------------------
  // Wrapper styles
  // ------------------------------------------------

  const wrapperClass = [
    NAVBAR_OFFSET,
    background,
    !isReady && minHeight,
  ]
    .filter(Boolean)
    .join(" ");

  // ------------------------------------------------
  // Render
  // ------------------------------------------------

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-busy={!isReady}
      className={wrapperClass}
    >
      {isVisible ? (
        <SectionErrorBoundary>
          <Suspense fallback={<SectionSkeleton />}>
            <Component />

            <ReadySignal onReady={markReady} />
          </Suspense>
        </SectionErrorBoundary>
      ) : (
        <SectionSkeleton />
      )}
    </section>
  );
}

export default memo(DeferredSection);

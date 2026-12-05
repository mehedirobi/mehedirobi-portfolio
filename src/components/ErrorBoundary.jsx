
import { Component, createRef } from "react";
import {
  FiAlertTriangle,
  FiRefreshCw,
  FiRotateCw,
} from "react-icons/fi";

// --------------------------------------------------
// Configuration
// --------------------------------------------------

const ERROR_TITLE = "Something went wrong | Mehedi Robi";
const IS_DEV = import.meta.env.DEV;

// --------------------------------------------------
// Styles
// --------------------------------------------------

const FOCUS_RING = `
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-accent
  focus-visible:ring-offset-2
  focus-visible:ring-offset-white
  dark:focus-visible:ring-offset-slate-950
`;

const BUTTON_BASE = `
  group relative inline-flex h-12 w-full
  items-center justify-center gap-2
  overflow-hidden rounded-full px-6
  text-sm font-semibold sm:w-auto
  transition-[transform,border-color,background-color,color,box-shadow]
  duration-300 ease-out
  hover:-translate-y-0.5
  active:translate-y-0 active:scale-[0.98]
  motion-reduce:transition-none
  motion-reduce:hover:translate-y-0
  motion-reduce:active:scale-100
  ${FOCUS_RING}
`;

const BUTTON_PRIMARY = `
  ${BUTTON_BASE}
  border border-white/20
  bg-gradient-to-r from-blue-600 to-indigo-600
  text-white
  shadow-[0_0_0_1px_rgba(37,99,235,0.15),0_6px_20px_-4px_rgba(37,99,235,0.55),inset_0_1px_0_rgba(255,255,255,0.25)]
  hover:shadow-[0_0_0_1px_rgba(37,99,235,0.25),0_12px_28px_-4px_rgba(37,99,235,0.65),inset_0_1px_0_rgba(255,255,255,0.3)]
`;

const BUTTON_SECONDARY = `
  ${BUTTON_BASE}
  border border-default
  bg-surface text-strong shadow-sm
  hover:border-accent/40
  hover:bg-accent/10
  hover:text-accent
  hover:shadow-md
`;

// --------------------------------------------------
// Reusable Button
// --------------------------------------------------

function ActionButton({
  primary = false,
  icon: Icon,
  children,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={primary ? BUTTON_PRIMARY : BUTTON_SECONDARY}
    >
      {primary && (
        <span
          aria-hidden="true"
          className="
            absolute inset-0
            bg-gradient-to-r
            from-blue-700 to-indigo-700
            opacity-0 transition-opacity duration-300
            group-hover:opacity-100
          "
        />
      )}

      <Icon
        aria-hidden="true"
        className="relative z-10 h-4 w-4 shrink-0"
      />

      <span className="relative z-10">
        {children}
      </span>
    </button>
  );
}

// --------------------------------------------------
// Error Fallback
// --------------------------------------------------

function ErrorFallback({
  headingRef,
  attempts,
  error,
  componentStack,
  onRetry,
  onRefresh,
}) {
  const hasRetried = attempts > 0;

  const primaryAction = hasRetried
    ? {
        label: "Refresh page",
        icon: FiRefreshCw,
        onClick: onRefresh,
      }
    : {
        label: "Try again",
        icon: FiRotateCw,
        onClick: onRetry,
      };

  const secondaryAction = hasRetried
    ? {
        label: "Try again",
        icon: FiRotateCw,
        onClick: onRetry,
      }
    : {
        label: "Refresh page",
        icon: FiRefreshCw,
        onClick: onRefresh,
      };

  return (
    <div
      className="
        relative isolate grid min-h-dvh
        place-items-center overflow-hidden
        bg-canvas px-4 py-16
        text-strong sm:px-6
      "
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="
            absolute -top-24 right-0
            h-72 w-72 rounded-full
            bg-blue-600/10 blur-3xl
            sm:h-96 sm:w-96
          "
        />

        <div
          className="
            absolute -bottom-24 left-0
            h-72 w-72 rounded-full
            bg-indigo-600/10 blur-3xl
            sm:h-96 sm:w-96
          "
        />
      </div>

      <div className="w-full max-w-lg text-center">

        {/* Error icon */}
        <div
          aria-hidden="true"
          className="
            mx-auto grid h-16 w-16
            place-items-center rounded-2xl
            border border-default
            bg-surface text-accent
            shadow-[0_0_0_1px_rgba(15,23,42,0.04),0_2px_8px_rgba(15,23,42,0.06),0_12px_32px_-8px_rgba(15,23,42,0.16)]
            dark:shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_2px_8px_rgba(0,0,0,0.3),0_12px_32px_-8px_rgba(0,0,0,0.6)]
          "
        >
          <FiAlertTriangle className="h-7 w-7" />
        </div>

        {/* Error message */}
        <div role="alert" className="mt-8">
          <p
            className="
              text-sm font-semibold uppercase
              tracking-[0.18em] text-accent
            "
          >
            Unexpected error
          </p>

          <h1
            ref={headingRef}
            tabIndex={-1}
            className="
              mt-3 text-balance
              text-3xl font-bold tracking-tight
              text-strong outline-none
              sm:text-4xl
            "
          >
            This page could not load
          </h1>

          <p
            className="
              mx-auto mt-4 max-w-md
              text-pretty text-base
              leading-7 text-muted
              sm:text-lg sm:leading-8
            "
          >
            {hasRetried
              ? "That didn’t fix it. Refreshing the page usually does."
              : "Please try again. If the problem continues, refresh the page."}
          </p>
        </div>

        {/* Actions */}
        <div
          className="
            mt-8 flex flex-col
            items-center justify-center gap-3
            sm:flex-row
          "
        >
          <ActionButton
            primary
            icon={primaryAction.icon}
            onClick={primaryAction.onClick}
          >
            {primaryAction.label}
          </ActionButton>

          <ActionButton
            icon={secondaryAction.icon}
            onClick={secondaryAction.onClick}
          >
            {secondaryAction.label}
          </ActionButton>
        </div>

        {/* Development-only error details */}
        {IS_DEV && error && (
          <details
            className="
              mt-10 rounded-2xl
              border border-default
              bg-surface p-4 text-left shadow-sm
            "
          >
            <summary
              className={`
                cursor-pointer rounded-sm
                text-sm font-semibold text-strong
                ${FOCUS_RING}
              `}
            >
              Error details (development only)
            </summary>

            <pre
              className="
                mt-3 max-h-64 overflow-auto
                whitespace-pre-wrap break-words
                rounded-xl bg-canvas p-3
                font-mono text-xs leading-5
                text-red-600 dark:text-red-400
              "
            >
              {String(
                error.stack || error.message || error
              )}

              {componentStack
                ? `\n\nComponent stack:${componentStack}`
                : ""}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}

// --------------------------------------------------
// Error Boundary
// --------------------------------------------------

/**
 * Catches rendering errors in its descendant component tree.
 *
 * Props:
 * - children: React elements
 * - onError(error, errorInfo): optional error reporting callback
 * - onReset(): optional callback before retrying the children
 *
 * Limitations:
 * Error boundaries do not catch errors from event handlers,
 * asynchronous callbacks, or the boundary itself.
 */

export default class ErrorBoundary extends Component {
  state = {
    hasError: false,
    error: null,
    componentStack: null,
    attempts: 0,
  };

  headingRef = createRef();

  previousTitle = null;

  // ------------------------------------------------
  // Error state
  // ------------------------------------------------

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
    };
  }

  // ------------------------------------------------
  // Error reporting
  // ------------------------------------------------

  componentDidCatch(error, errorInfo) {
    if (IS_DEV) {
      console.error(
        "[ErrorBoundary] Uncaught rendering error:",
        error,
        errorInfo?.componentStack
      );

      this.setState({
        componentStack: errorInfo?.componentStack ?? null,
      });
    }

    // Optional external error reporting.
    try {
      this.props.onError?.(error, errorInfo);
    } catch (reportingError) {
      if (IS_DEV) {
        console.error(
          "[ErrorBoundary] Error reporting failed:",
          reportingError
        );
      }
    }
  }

  // ------------------------------------------------
  // Lifecycle
  // ------------------------------------------------

  componentDidUpdate(_prevProps, prevState) {
    const justFailed =
      this.state.hasError && !prevState.hasError;

    const justRecovered =
      !this.state.hasError && prevState.hasError;

    if (justFailed) {
      this.previousTitle = document.title;
      document.title = ERROR_TITLE;

      // Move keyboard focus to the error heading.
      this.headingRef.current?.focus({
        preventScroll: true,
      });
    }

    if (justRecovered) {
      this.restoreTitle();
    }
  }

  componentWillUnmount() {
    this.restoreTitle();
  }

  // ------------------------------------------------
  // Document title
  // ------------------------------------------------

  restoreTitle = () => {
    if (this.previousTitle === null) return;

    document.title = this.previousTitle;
    this.previousTitle = null;
  };

  // ------------------------------------------------
  // Retry
  // ------------------------------------------------

  handleRetry = () => {
    try {
      this.props.onReset?.();
    } catch (resetError) {
      if (IS_DEV) {
        console.error(
          "[ErrorBoundary] Reset callback failed:",
          resetError
        );
      }
    }

    this.setState((state) => ({
      hasError: false,
      error: null,
      componentStack: null,
      attempts: state.attempts + 1,
    }));
  };

  // ------------------------------------------------
  // Refresh
  // ------------------------------------------------

  handleRefresh = () => {
    window.location.reload();
  };

  // ------------------------------------------------
  // Render
  // ------------------------------------------------

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <ErrorFallback
        headingRef={this.headingRef}
        attempts={this.state.attempts}
        error={this.state.error}
        componentStack={this.state.componentStack}
        onRetry={this.handleRetry}
        onRefresh={this.handleRefresh}
      />
    );
  }
}

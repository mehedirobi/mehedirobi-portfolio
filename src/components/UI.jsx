
import React, { forwardRef, useState } from "react";

// --------------------------------------------------
// Utilities
// --------------------------------------------------

/**
 * Combine class names and remove unnecessary whitespace.
 * Note: This does not merge conflicting Tailwind utilities.
 */
const cn = (...parts) =>
  parts
    .flat(Infinity)
    .filter((part) => typeof part === "string" && part.trim())
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

const FOCUS_RING = `
  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-accent
  focus-visible:ring-offset-2
  focus-visible:ring-offset-white
  dark:focus-visible:ring-offset-slate-950
`;

// Detect caller-provided base padding and rounded utilities.
const BASE_PADDING_RE = /(^|\s)p[trblxyse]?-/;

const BASE_ROUNDED_RE =
  /(^|\s)rounded(?:-(?:none|sm|md|lg|xl|2xl|3xl|full|\[[^\]]+\]))?(?=\s|$)/;

// --------------------------------------------------
// Section
// --------------------------------------------------

/**
 * Full-width section with a centered content container.
 *
 * Props:
 * - as: HTML element or React component
 * - id: section anchor ID
 * - background: background utility classes
 * - padding: vertical padding utility classes
 * - maxWidth: inner container max-width
 * - className: outer element classes
 * - containerClassName: inner container classes
 */
export const Section = forwardRef(function Section(
  {
    as: Component = "section",
    id,
    children,
    className = "",
    containerClassName = "",
    background = "bg-canvas",
    padding = "py-16 sm:py-20 lg:py-24",
    maxWidth = "max-w-6xl",
    ...props
  },
  ref
) {
  return (
    <Component
      {...props}
      ref={ref}
      id={id}
      className={cn(
        "scroll-mt-[105px] px-4 sm:px-6 lg:px-8",
        background,
        padding,
        className
      )}
    >
      <div
        className={cn(
          "mx-auto w-full",
          maxWidth,
          containerClassName
        )}
      >
        {children}
      </div>
    </Component>
  );
});

// --------------------------------------------------
// Card
// --------------------------------------------------

const CARD_PADDING = {
  none: "p-0",
  sm: "p-4",
  md: "p-5",
  lg: "p-6 sm:p-8",
};

const CARD_VARIANTS = {
  default: "",

  elevated: "shadow-sm",

  interactive: `
    shadow-sm
    transition-[transform,border-color,box-shadow]
    duration-300 ease-out
    hover:-translate-y-0.5
    hover:border-accent/40
    hover:shadow-[0_16px_36px_-16px_rgba(37,99,235,0.35)]
    motion-reduce:transition-none
    motion-reduce:hover:translate-y-0
  `,
};

/**
 * Reusable surface container.
 *
 * padding:
 * - none | sm | md | lg
 * - Or custom Tailwind classes such as "p-5"
 *
 * variant:
 * - default | elevated | interactive
 */
export const Card = forwardRef(function Card(
  {
    as: Component = "div",
    variant = "default",
    padding = "md",
    className = "",
    children,
    ...props
  },
  ref
) {
  const hasCustomPadding = BASE_PADDING_RE.test(className);
  const hasCustomRadius = BASE_ROUNDED_RE.test(className);

  const paddingClass = hasCustomPadding
    ? ""
    : CARD_PADDING[padding] ?? padding;

  const roundedClass = hasCustomRadius
    ? ""
    : "rounded-2xl";

  return (
    <Component
      {...props}
      ref={ref}
      className={cn(
        "border border-default bg-surface",
        roundedClass,
        paddingClass,
        CARD_VARIANTS[variant],
        className
      )}
    >
      {children}
    </Component>
  );
});

// --------------------------------------------------
// Badge
// --------------------------------------------------

const BADGE_VARIANTS = {
  default: "border-line-strong bg-surface-raised text-primary",
  primary: "border-info/30 bg-info/10 text-info",
  secondary: "border-accent/30 bg-accent/10 text-accent",
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
  danger: "border-danger/30 bg-danger/10 text-danger",
};

const BADGE_SIZES = {
  sm: "px-2.5 py-1 text-[11px] leading-4",
  md: "px-3 py-1.5 text-xs leading-4",
};

/**
 * Small pill-shaped label.
 */
export const Badge = ({
  children,
  variant = "default",
  size = "sm",
  className = "",
  ...props
}) => (
  <span
    {...props}
    className={cn(
      "inline-flex select-none items-center gap-1.5 whitespace-nowrap rounded-full border font-medium tracking-wide",
      BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.default,
      BADGE_SIZES[size] ?? BADGE_SIZES.sm,
      className
    )}
  >
    {children}
  </span>
);

// --------------------------------------------------
// Button
// --------------------------------------------------

const BUTTON_BASE = `
  group/btn relative inline-flex
  select-none items-center justify-center
  gap-2 overflow-hidden whitespace-nowrap
  rounded-full font-semibold
  transition-[transform,border-color,background-color,color,box-shadow]
  duration-300 ease-out
`;

const BUTTON_INTERACTIVE = `
  hover:-translate-y-0.5
  active:translate-y-0
  active:scale-[0.98]
  motion-reduce:transition-none
  motion-reduce:hover:translate-y-0
  motion-reduce:active:scale-100
`;

const BUTTON_VARIANTS = {
  primary: {
    base: `
      border border-white/20
      bg-gradient-to-r from-blue-600 to-indigo-600
      text-white
      shadow-[0_0_0_1px_rgba(37,99,235,0.15),0_6px_20px_-4px_rgba(37,99,235,0.55),inset_0_1px_0_rgba(255,255,255,0.25)]
    `,
    hover: `
      hover:shadow-[0_0_0_1px_rgba(37,99,235,0.25),0_12px_28px_-4px_rgba(37,99,235,0.65),inset_0_1px_0_rgba(255,255,255,0.3)]
    `,
    overlay: "from-blue-700 to-indigo-700",
  },

  secondary: {
    base: "border border-default bg-surface text-strong shadow-sm",
    hover: `
      hover:border-accent/40
      hover:bg-accent/10
      hover:text-accent
      hover:shadow-md
    `,
  },

  ghost: {
    base: "border border-transparent text-muted",
    hover: "hover:bg-overlay/5 hover:text-strong",
  },

  danger: {
    base: `
      border border-white/20
      bg-gradient-to-r from-red-600 to-rose-600
      text-white
      shadow-[0_0_0_1px_rgba(220,38,38,0.15),0_6px_20px_-4px_rgba(220,38,38,0.5),inset_0_1px_0_rgba(255,255,255,0.25)]
    `,
    hover: `
      hover:shadow-[0_0_0_1px_rgba(220,38,38,0.25),0_12px_28px_-4px_rgba(220,99,38,0.6),inset_0_1px_0_rgba(255,255,255,0.3)]
    `,
    overlay: "from-red-700 to-rose-700",
  },
};

const BUTTON_SIZES = {
  sm: "min-h-9 px-4 text-xs",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-sm",
};

/**
 * Reusable button or link.
 *
 * Props:
 * - as: "button" | "a" | custom component
 * - variant: primary | secondary | ghost | danger
 * - size: sm | md | lg
 * - loading: blocks interaction and displays a spinner
 * - loadingText: optional loading label
 * - disabled: disables interaction
 * - fullWidth: stretches to container width
 */
export const Button = forwardRef(function Button(
  {
    as: Component = "button",
    children,
    variant = "primary",
    size = "md",
    className = "",
    loading = false,
    loadingText,
    disabled = false,
    fullWidth = false,
    type = "button",
    onClick,
    tabIndex,
    ...props
  },
  ref
) {
  const isNativeButton = Component === "button";
  const isBlocked = disabled || loading;

  const styles =
    BUTTON_VARIANTS[variant] ?? BUTTON_VARIANTS.primary;

  const handleClick = (event) => {
    if (isBlocked) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    onClick?.(event);
  };

  return (
    <Component
      {...props}
      ref={ref}
      type={isNativeButton ? type : undefined}
      disabled={isNativeButton && disabled ? true : undefined}
      aria-disabled={isBlocked ? true : undefined}
      aria-busy={loading || undefined}
      tabIndex={
        !isNativeButton && isBlocked
          ? -1
          : tabIndex
      }
      onClick={handleClick}
      className={cn(
        BUTTON_BASE,
        FOCUS_RING,
        BUTTON_SIZES[size] ?? BUTTON_SIZES.md,
        styles.base,
        isBlocked
          ? disabled
            ? "cursor-not-allowed opacity-50"
            : "cursor-wait"
          : [BUTTON_INTERACTIVE, styles.hover],
        fullWidth && "w-full",
        className
      )}
    >
      {/* Hover overlay */}
      {styles.overlay && !isBlocked && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100",
            styles.overlay
          )}
        />
      )}

      <span
        className="
          relative z-10 inline-flex
          items-center justify-center gap-2
        "
      >
        {loading && (
          <span
            aria-hidden="true"
            className="
              h-4 w-4 shrink-0
              animate-spin rounded-full
              border-2 border-current
              border-t-transparent
              motion-reduce:animate-none
            "
          />
        )}

        {loading && loadingText
          ? loadingText
          : children}
      </span>
    </Component>
  );
});

// --------------------------------------------------
// Optimized Image
// --------------------------------------------------

const FETCH_PRIORITY_PROP =
  Number.parseInt(React.version, 10) >= 19
    ? "fetchPriority"
    : "fetchpriority";

/**
 * Responsive and optimized image.
 *
 * - priority: eager loading and high fetch priority
 * - srcSet / sizes: responsive image support
 * - fallback: rendered when image fails
 * - width / height: reserve layout space
 * - decoding: async by default
 */
export const OptimizedImage = forwardRef(
  function OptimizedImage(
    {
      src,
      srcSet,
      sizes,
      alt = "",
      className = "",
      width,
      height,
      priority = false,
      loading,
      decoding = "async",
      fetchPriority,
      fallback = null,
      onLoad,
      onError,
      ...props
    },
    ref
  ) {
    const [failedImage, setFailedImage] = useState(null);

    const hasFailed = failedImage?.src === src;

    if (!src || hasFailed) {
      return fallback;
    }

    const resolvedLoading =
      loading ?? (priority ? "eager" : "lazy");

    const resolvedFetchPriority =
      fetchPriority ?? (priority ? "high" : undefined);

    const handleError = (event) => {
      setFailedImage({ src });

      onError?.(event);
    };

    return (
      <img
        {...props}
        {...(
          resolvedFetchPriority
            ? {
                [FETCH_PRIORITY_PROP]: resolvedFetchPriority,
              }
            : {}
        )}
        ref={ref}
        src={src}
        srcSet={srcSet || undefined}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        width={width}
        height={height}
        loading={resolvedLoading}
        decoding={decoding}
        onLoad={onLoad}
        onError={handleError}
        className={className}
      />
    );
  }
);


import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, m } from "framer-motion";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import {
  FiAlertCircle,
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiExternalLink,
  FiMail,
  FiMapPin,
  FiPhone,
  FiRefreshCw,
  FiSend,
} from "react-icons/fi";

import { Card, Section } from "./UI";

// --------------------------------------------------
// Configuration & Content
// --------------------------------------------------

const CONTACT_EMAIL = "mehedirobidev@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const REQUEST_TIMEOUT_MS = 15000;
const COPY_RESET_MS = 2000;

const CONTACTS = [
  {
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: FiMail,
    copyNoun: "Email address",
  },
  {
    label: "Phone",
    value: "+8801336458100",
    href: "tel:+8801336458100",
    icon: FiPhone,
    copyNoun: "Phone number",
  },
  {
    label: "Location",
    value: "Dhaka, Bangladesh",
    href: "https://maps.google.com/?q=Dhaka+Bangladesh",
    icon: FiMapPin,
  },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/mehedirobi",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mehedirobii/",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: `mailto:${CONTACT_EMAIL}`,
    icon: FiMail,
  },
];

// --------------------------------------------------
// Form Configuration
// --------------------------------------------------

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const FIELD_NAMES = Object.keys(initialForm);

const FIELDS = {
  name: {
    label: "Your Name",
    type: "text",
    placeholder: "Enter your name",
    autoComplete: "name",
    maxLength: 80,
  },

  email: {
    label: "Email Address",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
    inputMode: "email",
    maxLength: 254,
  },

  subject: {
    label: "Subject",
    type: "text",
    placeholder: "What is this about?",
    autoComplete: "off",
    maxLength: 120,
  },

  message: {
    label: "Your Message",
    multiline: true,
    rows: 5,
    placeholder: "Tell me about your project or opportunity...",
    autoComplete: "off",
    maxLength: 2000,
    showCount: true,
  },
};

// --------------------------------------------------
// Validation
// --------------------------------------------------

const VALIDATORS = {
  name: (value) =>
    value.trim().length >= 2
      ? ""
      : "Please enter your name.",

  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
      ? ""
      : "Please enter a valid email address.",

  subject: (value) =>
    value.trim().length >= 3
      ? ""
      : "Please add a subject.",

  message: (value) =>
    value.trim().length >= 10
      ? ""
      : "Message must be at least 10 characters long.",
};

const validateForm = (form) =>
  Object.fromEntries(
    FIELD_NAMES.map((name) => [
      name,
      VALIDATORS[name](form[name]),
    ])
  );

// --------------------------------------------------
// Status Messages
// --------------------------------------------------

const IDLE = {
  type: "idle",
  message: "",
};

const MESSAGES = {
  success:
    "Your message has been sent successfully. I'll get back to you soon.",

  error:
    "Something went wrong. Please try again or email me directly.",

  timeout:
    "The request took too long. Please try again.",

  offline:
    "You appear to be offline. Please check your connection.",
};

// --------------------------------------------------
// Shared Styles
// --------------------------------------------------

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-accent focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-canvas";

const CARD_HOVER =
  "transition-[transform,border-color,box-shadow] duration-300 ease-out " +
  "hover:-translate-y-1 hover:border-accent/35 " +
  "hover:shadow-[0_16px_36px_-16px_rgba(37,99,235,0.3)] " +
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const ICON_BUTTON =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center " +
  "rounded-xl border border-default bg-canvas text-muted shadow-sm " +
  "transition-[transform,border-color,background-color,color] duration-300 " +
  "hover:-translate-y-0.5 hover:border-accent/40 " +
  "hover:bg-accent/10 hover:text-accent " +
  "active:scale-95 motion-reduce:transition-none " +
  "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 " +
  FOCUS_RING;

const inputClasses = (hasError, multiline) =>
  `block w-full rounded-xl border bg-canvas px-4 py-3.5
   text-sm leading-6 text-strong shadow-sm
   placeholder:text-muted/60
   transition-[border-color,box-shadow,background-color] duration-200
   focus:outline-none focus:ring-4
   ${multiline ? "min-h-36 resize-y" : "min-h-12"}
   ${
     hasError
       ? "border-danger focus:border-danger focus:ring-danger/10"
       : "border-default hover:border-accent/40 focus:border-accent focus:ring-accent/10"
   }`;

// --------------------------------------------------
// Animation
// --------------------------------------------------

const EASE = [0.22, 1, 0.36, 1];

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
    y: 16,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE,
      delay: index * 0.08,
    },
  }),
};

const viewport = {
  once: true,
  amount: 0.12,
};

// --------------------------------------------------
// Clipboard Utility
// --------------------------------------------------

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Use fallback below.
  }

  const textarea = document.createElement("textarea");

  textarea.value = text;
  textarea.setAttribute("readonly", "");

  textarea.style.position = "fixed";
  textarea.style.opacity = "0";

  document.body.appendChild(textarea);

  textarea.select();
  textarea.setSelectionRange(0, text.length);

  let succeeded = false;

  try {
    succeeded = document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }

  return succeeded;
}

function useCopyToClipboard() {
  const [copied, setCopied] = useState({
    key: null,
    ok: true,
    message: "",
  });

  const timerRef = useRef(null);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const copy = useCallback(async (key, text, noun) => {
    const ok = await copyText(text);

    window.clearTimeout(timerRef.current);

    setCopied({
      key,
      ok,
      message: ok
        ? `${noun} copied to clipboard.`
        : `Could not copy ${noun.toLowerCase()}.`,
    });

    timerRef.current = window.setTimeout(() => {
      setCopied({
        key: null,
        ok: true,
        message: "",
      });
    }, COPY_RESET_MS);
  }, []);

  return [copied, copy];
}

// --------------------------------------------------
// Section Header
// --------------------------------------------------

function SectionHeader() {
  return (
    <m.header
      variants={headerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
    >
      <m.p
        variants={fadeUp}
        className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent"
      >
        Get in Touch
      </m.p>

      <m.h2
        id="contact-heading"
        variants={fadeUp}
        className="text-balance text-section font-bold tracking-tight text-strong"
      >
        Let's Connect
      </m.h2>

      <m.p
        variants={fadeUp}
        className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-7 text-muted sm:text-base sm:leading-8"
      >
        Have a project, an opportunity, or just want to say hello?
        I'd love to hear from you.
      </m.p>
    </m.header>
  );
}

// --------------------------------------------------
// Copy Button
// --------------------------------------------------

function CopyButton({ item, copied, onCopy }) {
  const isCopied = copied.key === item.label;
  const showSuccess = isCopied && copied.ok;

  return (
    <span className="relative shrink-0">
      <button
        type="button"
        onClick={() =>
          onCopy(item.label, item.value, item.copyNoun)
        }
        aria-label={`Copy ${item.copyNoun.toLowerCase()}`}
        className={
          showSuccess
            ? `${ICON_BUTTON} border-emerald-500/40 bg-emerald-500/10 text-emerald-500`
            : ICON_BUTTON
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={showSuccess ? "check" : "copy"}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.15 }}
          >
            {showSuccess ? (
              <FiCheck className="h-4 w-4" />
            ) : (
              <FiCopy className="h-4 w-4" />
            )}
          </m.span>
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {isCopied && (
          <m.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="pointer-events-none absolute bottom-full right-0 z-10 mb-2 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-lg dark:bg-white dark:text-slate-900"
          >
            {copied.ok ? "Copied!" : "Copy failed"}
          </m.span>
        )}
      </AnimatePresence>
    </span>
  );
}

// --------------------------------------------------
// Contact Information Card
// --------------------------------------------------

function ContactCard({ item, copied, onCopy }) {
  const {
    label,
    value,
    href,
    icon: Icon,
    copyNoun,
  } = item;

  const isExternal = href.startsWith("http");

  return (
    <m.li variants={fadeUp}>
      <Card
        className={`group flex items-center gap-3.5 rounded-2xl border border-default bg-surface p-4 shadow-sm sm:gap-4 sm:p-5 ${CARD_HOVER}`}
      >
        {/* Icon */}
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/10 bg-accent/10 text-accent transition-[background-color,color,transform] duration-300 group-hover:scale-105 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white motion-reduce:transition-none"
        >
          <Icon className="h-5 w-5" />
        </div>

        {/* Information */}
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
            {label}
          </p>

          <a
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className={`mt-1 block break-words text-sm font-semibold text-strong transition-colors duration-200 hover:text-accent sm:text-base ${FOCUS_RING}`}
          >
            {value}
          </a>
        </div>

        {/* Action */}
        {copyNoun ? (
          <CopyButton
            item={item}
            copied={copied}
            onCopy={onCopy}
          />
        ) : (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open location in Google Maps"
            className={ICON_BUTTON}
          >
            <FiExternalLink className="h-4 w-4" />
          </a>
        )}
      </Card>
    </m.li>
  );
}

// --------------------------------------------------
// Social Links
// --------------------------------------------------

function SocialsCard() {
  return (
    <m.div variants={fadeUp}>
      <Card className="rounded-2xl border border-default bg-surface p-5 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/30 hover:shadow-md sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-strong">
              Find me online
            </h3>

            <p className="mt-1 text-sm leading-6 text-muted">
              Let's connect and stay in touch.
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent"
          >
            <FiExternalLink className="h-5 w-5" />
          </span>
        </div>

        <ul
          aria-label="Social links"
          className="mt-5 flex flex-wrap items-center gap-3"
        >
          {SOCIALS.map(({ label, href, icon: Icon }) => {
            const isExternal = !href.startsWith("mailto:");

            return (
              <li key={label}>
                <a
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={
                    isExternal
                      ? `${label} (opens in a new tab)`
                      : label
                  }
                  title={label}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-default bg-canvas text-muted shadow-sm transition-[transform,border-color,background-color,color] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-accent/10 hover:text-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS_RING}`}
                >
                  <Icon className="h-[19px] w-[19px]" />
                </a>
              </li>
            );
          })}
        </ul>
      </Card>
    </m.div>
  );
}

// --------------------------------------------------
// Form Field
// --------------------------------------------------

function Field({
  id,
  label,
  error,
  multiline = false,
  showCount = false,
  inputRef,
  value,
  ...props
}) {
  const errorId = `${id}-error`;
  const Tag = multiline ? "textarea" : "input";

  return (
    <div className="min-w-0">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label
          htmlFor={id}
          className="text-sm font-semibold text-strong"
        >
          {label}
          <span className="ml-1 text-danger">*</span>
        </label>

        {showCount && (
          <span
            aria-hidden="true"
            className="text-xs tabular-nums text-muted"
          >
            {value.length}/{props.maxLength}
          </span>
        )}
      </div>

      <Tag
        id={id}
        ref={inputRef}
        value={value}
        required
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        className={inputClasses(Boolean(error), multiline)}
        {...props}
      />

      <AnimatePresence initial={false}>
        {error && (
          <m.p
            id={errorId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-2 flex items-center gap-1.5 text-xs font-medium text-danger"
          >
            <FiAlertCircle className="h-3.5 w-3.5 shrink-0" />
            {error}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// --------------------------------------------------
// Submit Button
// --------------------------------------------------

const SUBMIT_STATES = {
  idle: {
    label: "Send Message",
    icon: FiSend,
    tone:
      "from-blue-600 to-indigo-600 " +
      "shadow-[0_6px_20px_-5px_rgba(37,99,235,0.5)] " +
      "hover:shadow-[0_12px_28px_-5px_rgba(37,99,235,0.6)]",
  },

  loading: {
    label: "Sending Message...",
    icon: null,
    tone: "from-blue-600 to-indigo-600",
  },

  success: {
    label: "Message Sent",
    icon: FiCheck,
    tone:
      "from-emerald-600 to-teal-600 " +
      "shadow-[0_6px_20px_-5px_rgba(5,150,105,0.4)]",
  },

  error: {
    label: "Try Again",
    icon: FiRefreshCw,
    tone:
      "from-red-600 to-rose-600 " +
      "shadow-[0_6px_20px_-5px_rgba(220,38,38,0.4)]",
  },
};

function SubmitButton({ state }) {
  const {
    label,
    icon: Icon,
    tone,
  } = SUBMIT_STATES[state];

  const isDisabled =
    state === "loading" || state === "success";

  return (
    <button
      type="submit"
      disabled={isDisabled}
      className={`group relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/15 bg-gradient-to-r px-7 text-sm font-semibold text-white transition-[transform,box-shadow,opacity] duration-300 ease-out sm:w-auto sm:min-w-44 ${
        tone
      } ${
        isDisabled
          ? "cursor-not-allowed opacity-90"
          : "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
      } motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS_RING}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={state}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.15 }}
          className="inline-flex items-center gap-2"
        >
          {state === "loading" ? (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
            />
          ) : (
            Icon && <Icon className="h-4 w-4" />
          )}

          {label}
        </m.span>
      </AnimatePresence>
    </button>
  );
}

// --------------------------------------------------
// Form Status
// --------------------------------------------------

function FormStatus({ status }) {
  return (
    <div aria-live="polite" className="text-sm sm:flex-1">
      <AnimatePresence mode="wait" initial={false}>
        {status.type === "success" && (
          <m.p
            key="success"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-2 text-success"
          >
            <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{status.message}</span>
          </m.p>
        )}

        {status.type === "error" && (
          <m.p
            key="error"
            role="alert"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-2 text-danger"
          >
            <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />

            <span>
              {status.message}{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold underline underline-offset-2"
              >
                Email me
              </a>
            </span>
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// --------------------------------------------------
// Contact Form
// --------------------------------------------------

function ContactForm({ uid }) {
  const formHeadingId = `${uid}-form-heading`;

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(IDLE);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fieldRefs = useRef({});
  const honeypotRef = useRef(null);
  const submittingRef = useRef(false);
  const abortRef = useRef(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  // ----------------------------------------------
  // Handle Input Changes
  // ----------------------------------------------

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (touched[name]) {
      setErrors((current) => ({
        ...current,
        [name]: VALIDATORS[name](value),
      }));
    }

    setStatus((current) =>
      current.type === "success" || current.type === "error"
        ? IDLE
        : current
    );
  };

  // ----------------------------------------------
  // Handle Field Blur
  // ----------------------------------------------

  const handleBlur = (event) => {
    const { name, value } = event.target;

    setTouched((current) => ({
      ...current,
      [name]: true,
    }));

    setErrors((current) => ({
      ...current,
      [name]: VALIDATORS[name](value),
    }));
  };

  // ----------------------------------------------
  // Submit Form
  // ----------------------------------------------

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submittingRef.current) return;

    const nextErrors = validateForm(form);

    setErrors(nextErrors);

    setTouched(
      Object.fromEntries(
        FIELD_NAMES.map((name) => [name, true])
      )
    );

    const firstInvalid = FIELD_NAMES.find(
      (name) => nextErrors[name]
    );

    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    const resetForm = () => {
      setForm(initialForm);
      setErrors({});
      setTouched({});
    };

    // Honeypot spam protection
    if (honeypotRef.current?.value) {
      resetForm();

      setStatus({
        type: "success",
        message: MESSAGES.success,
      });

      return;
    }

    // Network check
    if (navigator.onLine === false) {
      setStatus({
        type: "error",
        message: MESSAGES.offline,
      });

      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    setStatus({
      type: "loading",
      message: "Sending your message...",
    });

    const controller = new AbortController();

    abortRef.current = controller;

    const timeoutId = window.setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT_MS
    );

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),

        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Unable to send message.");
      }

      const data = await response.json();

      if (
        !data ||
        typeof data !== "object" ||
        (data.success !== true && data.success !== "true")
      ) {
        throw new Error("Unable to send message.");
      }

      resetForm();

      setStatus({
        type: "success",
        message: MESSAGES.success,
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error?.name === "AbortError"
            ? MESSAGES.timeout
            : MESSAGES.error,
      });
    } finally {
      window.clearTimeout(timeoutId);

      abortRef.current = null;
      submittingRef.current = false;

      setIsSubmitting(false);
    }
  };

  // ----------------------------------------------
  // Field Props
  // ----------------------------------------------

  const fieldProps = (name) => ({
    ...FIELDS[name],

    id: `${uid}-${name}`,
    name,
    value: form[name],
    error: errors[name],

    readOnly: isSubmitting,

    onChange: handleChange,
    onBlur: handleBlur,

    inputRef: (node) => {
      fieldRefs.current[name] = node;
    },
  });

  const submitState = isSubmitting
    ? "loading"
    : status.type === "success"
      ? "success"
      : status.type === "error"
        ? "error"
        : "idle";

  // ----------------------------------------------
  // Render
  // ----------------------------------------------

  return (
    <Card className="h-full rounded-2xl border border-default bg-surface p-5 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/20 hover:shadow-md sm:p-7 lg:p-8">
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={formHeadingId}
        aria-busy={isSubmitting}
      >
        {/* Form Heading */}
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <FiMail className="h-5 w-5" />
            </span>

            <div>
              <h3
                id={formHeadingId}
                className="text-lg font-bold tracking-tight text-strong sm:text-xl"
              >
                Send a Message
              </h3>

              <p className="mt-0.5 text-xs text-muted sm:text-sm">
                I'll get back to you as soon as possible.
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-6 h-px bg-default"
          />
        </div>

        {/* Honeypot */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label>
            Leave this field empty

            <input
              ref={honeypotRef}
              type="text"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>

        {/* Fields */}
        <div className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field {...fieldProps("name")} />

            <Field {...fieldProps("email")} />
          </div>

          <Field {...fieldProps("subject")} />

          <Field {...fieldProps("message")} />
        </div>

        {/* Submit */}
        <div className="mt-7 flex flex-col gap-4 border-t border-default pt-6 sm:flex-row sm:items-center">
          <SubmitButton state={submitState} />

          <FormStatus status={status} />
        </div>
      </form>
    </Card>
  );
}

// --------------------------------------------------
// Main Contact Section
// --------------------------------------------------

export default function Contact({ id = "contact" }) {
  const uid = useId();

  const [copied, copy] = useCopyToClipboard();

  return (
    <MotionConfig reducedMotion="user">
      <Section
        id={id}
        aria-labelledby="contact-heading"
        background="bg-canvas"
      >
        <div className="mx-auto max-w-6xl">

          {/* Section Header */}
          <SectionHeader />

          {/* Main Layout */}
          <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-12">

            {/* ---------------------------------- */}
            {/* Left: Contact Information */}
            {/* ---------------------------------- */}

            <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">

              {/* Contact Cards */}
              <m.ul
                variants={headerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                className="flex flex-col gap-4"
              >
                {CONTACTS.map((item) => (
                  <ContactCard
                    key={item.label}
                    item={item}
                    copied={copied}
                    onCopy={copy}
                  />
                ))}
              </m.ul>

              {/* Social Links */}
              <m.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                className="mt-auto"
              >
                <SocialsCard />
              </m.div>
            </div>

            {/* ---------------------------------- */}
            {/* Right: Contact Form */}
            {/* ---------------------------------- */}

            <m.div
              variants={cardVariants}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="min-w-0 lg:col-span-7"
            >
              <ContactForm uid={uid} />
            </m.div>
          </div>

          {/* Screen Reader Copy Feedback */}
          <p
            role="status"
            aria-live="polite"
            className="sr-only"
          >
            {copied.message}
          </p>
        </div>
      </Section>
    </MotionConfig>
  );
}

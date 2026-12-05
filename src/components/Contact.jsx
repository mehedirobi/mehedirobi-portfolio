
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  m,
  useReducedMotion,
} from "framer-motion";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheck,
  FiCheckCircle,
  FiCopy,
  FiExternalLink,
  FiMail,
  FiMapPin,
  FiPhone,
  FiRefreshCw,
  FiSend,
  FiTerminal,
} from "react-icons/fi";

import { Card, Section } from "./UI";

// ==================================================
// Configuration
// ==================================================

const CONTACT_EMAIL = "mehedirobidev@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const REQUEST_TIMEOUT_MS = 15000;
const COPY_RESET_MS = 2000;

// ==================================================
// Contact Information
// ==================================================

const CONTACTS = [
  {
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    description: "Drop me an email",
    icon: FiMail,
    copyNoun: "Email address",
  },
  {
    label: "Phone",
    value: "+8801336458100",
    href: "tel:+8801336458100",
    description: "Available for conversations",
    icon: FiPhone,
    copyNoun: "Phone number",
  },
  {
    label: "Location",
    value: "Dhaka, Bangladesh",
    href: "https://maps.google.com/?q=Dhaka+Bangladesh",
    description: "Based in Bangladesh",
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

// ==================================================
// Form Configuration
// ==================================================

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const FIELD_NAMES = Object.keys(initialForm);

const FIELDS = {
  name: {
    label: "Full Name",
    type: "text",
    placeholder: "John Doe",
    autoComplete: "name",
    maxLength: 80,
  },

  email: {
    label: "Email Address",
    type: "email",
    placeholder: "john@example.com",
    autoComplete: "email",
    inputMode: "email",
    maxLength: 254,
  },

  subject: {
    label: "Subject",
    type: "text",
    placeholder: "Project inquiry",
    autoComplete: "off",
    maxLength: 120,
  },

  message: {
    label: "Message",
    multiline: true,
    rows: 5,
    placeholder:
      "Tell me about your project, idea, or opportunity...",
    autoComplete: "off",
    maxLength: 2000,
    showCount: true,
  },
};

// ==================================================
// Validation
// ==================================================

const VALIDATORS = {
  name: (value) =>
    value.trim().length >= 2
      ? ""
      : "Please enter at least 2 characters.",

  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
      ? ""
      : "Please enter a valid email address.",

  subject: (value) =>
    value.trim().length >= 3
      ? ""
      : "Please enter a subject.",

  message: (value) =>
    value.trim().length >= 10
      ? ""
      : "Message must contain at least 10 characters.",
};

const validateForm = (form) =>
  Object.fromEntries(
    FIELD_NAMES.map((name) => [
      name,
      VALIDATORS[name](form[name]),
    ])
  );

// ==================================================
// Status Messages
// ==================================================

const IDLE = {
  type: "idle",
  message: "",
};

const MESSAGES = {
  success:
    "Message sent successfully! I'll get back to you soon.",

  error:
    "Unable to send your message. Please try again or email me directly.",

  timeout:
    "Request timed out. Please try again.",

  offline:
    "You appear to be offline. Check your internet connection.",
};

// ==================================================
// Shared Styles
// ==================================================

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-accent focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-canvas";

const CARD_BASE =
  "rounded-2xl border border-default bg-surface shadow-sm";

const CARD_HOVER =
  "transition-[transform,border-color,box-shadow] duration-300 ease-out " +
  "hover:-translate-y-1 hover:border-accent/35 " +
  "hover:shadow-[0_18px_40px_-20px_rgba(37,99,235,0.3)] " +
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const ICON_BUTTON =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center " +
  "rounded-xl border border-default bg-canvas text-muted " +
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
   ${multiline ? "min-h-36 resize-y" : "h-12"}
   ${
     hasError
       ? "border-danger focus:border-danger focus:ring-danger/10"
       : "border-default hover:border-accent/40 focus:border-accent focus:ring-accent/10"
   }`;

// ==================================================
// Motion Variants
// ==================================================

const EASE = [0.22, 1, 0.36, 1];

const staggerContainer = {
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

const viewport = {
  once: true,
  amount: 0.12,
};

// ==================================================
// Clipboard
// ==================================================

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Continue with fallback.
  }

  const textarea = document.createElement("textarea");

  textarea.value = text;
  textarea.setAttribute("readonly", "");

  textarea.style.position = "fixed";
  textarea.style.opacity = "0";

  document.body.appendChild(textarea);
  textarea.select();
  textarea.setSelectionRange(0, text.length);

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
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
        : `Unable to copy ${noun.toLowerCase()}.`,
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

// ==================================================
// Section Header
// ==================================================

function SectionHeader() {
  return (
    <m.header
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
    >
      <m.div
        variants={fadeUp}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3.5 py-1.5"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>

        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
          Get in Touch
        </span>
      </m.div>

      <m.h2
        variants={fadeUp}
        id="contact-heading"
        className="text-balance text-section font-bold tracking-tight text-strong"
      >
        Let's Build Something
        <span className="text-accent"> Together.</span>
      </m.h2>

      <m.p
        variants={fadeUp}
        className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-7 text-muted sm:text-base sm:leading-8"
      >
        Have an interesting idea, a project, or an opportunity?
        Let's connect and make something meaningful.
      </m.p>
    </m.header>
  );
}

// ==================================================
// Copy Button
// ==================================================

function CopyButton({ item, copied, onCopy }) {
  const isCopied = copied.key === item.label;
  const success = isCopied && copied.ok;

  return (
    <span className="relative shrink-0">
      <button
        type="button"
        onClick={() =>
          onCopy(item.label, item.value, item.copyNoun)
        }
        aria-label={`Copy ${item.copyNoun}`}
        className={
          success
            ? `${ICON_BUTTON} border-emerald-500/40 bg-emerald-500/10 text-emerald-500`
            : ICON_BUTTON
        }
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={success ? "success" : "copy"}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.15 }}
          >
            {success ? (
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
            className="pointer-events-none absolute bottom-full right-0 z-20 mb-2 whitespace-nowrap rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-xl dark:bg-white dark:text-slate-900"
          >
            {copied.ok ? "Copied!" : "Copy failed"}
          </m.span>
        )}
      </AnimatePresence>
    </span>
  );
}

// ==================================================
// Contact Card
// ==================================================

function ContactCard({ item, copied, onCopy }) {
  const {
    label,
    value,
    href,
    description,
    icon: Icon,
    copyNoun,
  } = item;

  const isExternal = href.startsWith("http");

  return (
    <m.li variants={fadeUp}>
      <Card
        className={`group relative flex items-center gap-3.5 overflow-hidden p-4 sm:gap-4 sm:p-5 ${CARD_BASE} ${CARD_HOVER}`}
      >
        {/* Subtle hover accent */}
        <div
          aria-hidden="true"
          className="absolute inset-y-3 left-0 w-0.5 origin-center scale-y-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-y-100 motion-reduce:transition-none"
        />

        {/* Icon */}
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-accent/10 text-accent transition-[transform,background-color,color,border-color] duration-300 group-hover:scale-105 group-hover:border-accent/30 group-hover:bg-accent group-hover:text-white motion-reduce:transition-none"
        >
          <Icon className="h-5 w-5" />
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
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

          <p className="mt-1 text-xs text-muted">
            {description}
          </p>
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

// ==================================================
// Social Links
// ==================================================

function SocialsCard() {
  return (
    <m.div variants={fadeUp}>
      <Card
        className={`group p-5 sm:p-6 ${CARD_BASE} ${CARD_HOVER}`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-strong">
              Find me online
            </h3>

            <p className="mt-1 text-sm leading-6 text-muted">
              Connect with me across platforms.
            </p>
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-default bg-canvas text-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent">
            <FiArrowUpRight className="h-5 w-5" />
          </span>
        </div>

        <ul className="mt-5 flex items-center gap-3">
          {SOCIALS.map(({ label, href, icon: Icon }) => {
            const external = !href.startsWith("mailto:");

            return (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={
                    external
                      ? `${label} (opens in a new tab)`
                      : label
                  }
                  title={label}
                  className={`group/social inline-flex h-11 w-11 items-center justify-center rounded-xl border border-default bg-canvas text-muted transition-[transform,border-color,background-color,color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-accent/10 hover:text-accent hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS_RING}`}
                >
                  <Icon className="h-[19px] w-[19px] transition-transform duration-300 group-hover/social:scale-110 motion-reduce:transition-none" />
                </a>
              </li>
            );
          })}
        </ul>
      </Card>
    </m.div>
  );
}

// ==================================================
// Contact Information Panel
// ==================================================

function ContactPanel({ copied, onCopy }) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      {/* Intro */}
      <m.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="px-1 pb-1"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          <FiTerminal className="h-4 w-4 text-accent" />
          <span>Contact Information</span>
        </div>

        <h3 className="mt-3 text-xl font-bold tracking-tight text-strong sm:text-2xl">
          Let's talk about your next idea.
        </h3>

        <p className="mt-2 max-w-md text-sm leading-7 text-muted">
          Whether it's a collaboration, an opportunity, or a
          simple conversation, feel free to reach out.
        </p>
      </m.div>

      {/* Contact Methods */}
      <m.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="flex flex-col gap-3"
      >
        {CONTACTS.map((item) => (
          <ContactCard
            key={item.label}
            item={item}
            copied={copied}
            onCopy={onCopy}
          />
        ))}
      </m.ul>

      {/* Socials */}
      <m.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mt-auto"
      >
        <SocialsCard />
      </m.div>
    </div>
  );
}

// ==================================================
// Form Field
// ==================================================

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

// ==================================================
// Submit Button
// ==================================================

const SUBMIT_STATES = {
  idle: {
    label: "Send Message",
    icon: FiSend,
    style:
      "from-blue-600 to-indigo-600 shadow-[0_6px_20px_-5px_rgba(37,99,235,0.45)] hover:shadow-[0_12px_28px_-5px_rgba(37,99,235,0.55)]",
  },

  loading: {
    label: "Sending Message...",
    icon: null,
    style: "from-blue-600 to-indigo-600",
  },

  success: {
    label: "Message Sent",
    icon: FiCheck,
    style: "from-emerald-600 to-teal-600",
  },

  error: {
    label: "Try Again",
    icon: FiRefreshCw,
    style: "from-red-600 to-rose-600",
  },
};

function SubmitButton({ state }) {
  const { label, icon: Icon, style } = SUBMIT_STATES[state];

  const disabled = state === "loading" || state === "success";

  return (
    <button
      type="submit"
      disabled={disabled}
      className={`group relative inline-flex h-12 w-full items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-gradient-to-r px-7 text-sm font-semibold text-white transition-[transform,box-shadow] duration-300 ease-out sm:w-auto sm:min-w-44 ${
        style
      } ${
        disabled
          ? "cursor-not-allowed opacity-90"
          : "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
      } motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${FOCUS_RING}`}
    >
      {/* Hover highlight */}
      {!disabled && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
        />
      )}

      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={state}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.15 }}
          className="relative z-10 inline-flex items-center gap-2"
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

// ==================================================
// Form Status
// ==================================================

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

// ==================================================
// Contact Form
// ==================================================

function ContactForm({ uid }) {
  const headingId = `${uid}-form-heading`;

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
  // Input Change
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
  // Input Blur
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
  // Submit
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
    <Card
      className={`relative h-full overflow-hidden p-5 sm:p-7 lg:p-8 ${CARD_BASE} transition-[border-color,box-shadow] duration-300 hover:border-accent/25 hover:shadow-md`}
    >
      {/* Top accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
      />

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={headingId}
        aria-busy={isSubmitting}
      >
        {/* Form Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-accent/10 text-accent">
              <FiTerminal className="h-5 w-5" />
            </span>

            <div className="min-w-0">
              <h3
                id={headingId}
                className="text-lg font-bold tracking-tight text-strong sm:text-xl"
              >
                Send a Message
              </h3>

              <p className="mt-0.5 text-xs text-muted sm:text-sm">
                I'd love to hear from you.
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-default bg-canvas px-2.5 py-1.5 text-[10px] font-medium text-muted sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Direct Message
          </span>
        </div>

        <div
          aria-hidden="true"
          className="my-6 h-px bg-default"
        />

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

        {/* Form Fields */}
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field {...fieldProps("name")} />

            <Field {...fieldProps("email")} />
          </div>

          <Field {...fieldProps("subject")} />

          <Field {...fieldProps("message")} />
        </div>

        {/* Submit Area */}
        <div className="mt-7 flex flex-col gap-4 border-t border-default pt-6 sm:flex-row sm:items-center">
          <SubmitButton state={submitState} />

          <FormStatus status={status} />
        </div>

        {/* Privacy Note */}
        <p className="mt-5 flex items-center gap-2 text-xs leading-5 text-muted">
          <FiCheckCircle className="h-3.5 w-3.5 shrink-0 text-accent" />
          Your information will only be used to respond to your message.
        </p>
      </form>
    </Card>
  );
}

// ==================================================
// Main Contact Section
// ==================================================

export default function Contact({ id = "contact" }) {
  const uid = useId();

  const [copied, copy] = useCopyToClipboard();

  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <Section
        id={id}
        aria-labelledby="contact-heading"
        background="bg-canvas"
      >
        <div className="mx-auto max-w-6xl">

          {/* Section Heading */}
          <SectionHeader />

          {/* Main Layout */}
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">

            {/* Left Column */}
            <m.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="min-w-0 lg:col-span-5"
            >
              <ContactPanel
                copied={copied}
                onCopy={copy}
              />
            </m.div>

            {/* Right Column */}
            <m.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="min-w-0 lg:col-span-7"
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.6, ease: EASE, delay: 0.08 }
              }
            >
              <ContactForm uid={uid} />
            </m.div>
          </div>

          {/* Screen Reader Feedback */}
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

"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Loader2,
  Mail,
  Phone,
  Shield,
  User,
} from "lucide-react";
import { contact, contactPage } from "@/content/site";
import { submitEnquiry, type EnquiryState } from "./actions";
import { cn } from "@/lib/utils";

const initialState: EnquiryState = { status: "idle" };

const inputBase =
  "w-full rounded-xl border border-navy/15 bg-[#f7f8fa] text-[15px] text-navy placeholder:text-navy/35 outline-none transition-all duration-200 hover:border-navy/30 hover:bg-white focus:border-navy focus:bg-white focus:ring-4 focus:ring-navy/[0.07] aria-invalid:border-red-600 aria-invalid:bg-red-50/30 aria-invalid:focus:ring-red-600/10";

function Field({
  label,
  name,
  type = "text",
  placeholder,
  icon: Icon,
  error,
  required,
  autoComplete,
  dense,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  icon?: React.ComponentType<{ className?: string }>;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  dense?: boolean;
  className?: string;
}) {
  return (
    <label className={cn("group block min-w-0", className)}>
      <span className={cn("flex items-center gap-1 text-[13px] font-medium tracking-[0.01em] text-navy/85", dense ? "mb-1" : "mb-1.5")}>
        {label}
        {required && <span className="text-red-600">*</span>}
      </span>
      <span className="relative block">
        {Icon && (
          <Icon
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-navy/35 transition-colors duration-200 group-focus-within:text-navy"
          />
        )}
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          className={cn(inputBase, dense ? "py-2.5" : "py-3", Icon ? "pr-4 pl-10" : "px-4")}
        />
      </span>
      {error && <span className="mt-1 block text-xs font-medium text-red-700">{error}</span>}
    </label>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-3 font-button text-[11px] font-medium uppercase tracking-[0.2em] text-navy/50 sm:col-span-2">
      <span>{children}</span>
      <span aria-hidden className="h-px flex-1 bg-navy/10" />
    </p>
  );
}

function InsuranceSelect({ dense, defaultValue = "" }: { dense?: boolean; defaultValue?: string }) {
  const matched = contactPage.insuranceTypes.includes(defaultValue) ? defaultValue : "";
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(matched);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn("relative min-w-0", !dense && "sm:col-span-2")}>
      <span className={cn("block text-[13px] font-medium tracking-[0.01em] text-navy/85", dense ? "mb-1" : "mb-1.5")}>
        Type of Insurance
      </span>
      <input type="hidden" name="insuranceType" value={value} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          inputBase,
          dense ? "py-2.5" : "py-3",
          "group relative flex cursor-pointer items-center pr-9 pl-10 text-left",
          open && "border-navy bg-white ring-4 ring-navy/[0.07]",
          !value && "text-navy/45",
        )}
      >
        <Shield
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 transition-colors duration-200",
            open ? "text-navy" : "text-navy/35",
          )}
        />
        <span className="block truncate">{value || "Select an option"}</span>
        <ChevronDown
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-navy/45 transition-transform duration-200",
            open && "rotate-180 text-navy",
          )}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Type of Insurance"
          data-lenis-prevent
          className={cn(
            "absolute inset-x-0 z-30 rounded-xl border border-navy/15 bg-white p-1.5 shadow-[0_18px_40px_-16px_rgba(10,31,68,0.35)]",
            dense ? "bottom-full mb-2" : "top-full mt-2",
          )}
        >
          {contactPage.insuranceTypes.map((type) => {
            const selected = type === value;
            return (
              <li key={type} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    setValue(type);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-left text-sm transition-colors",
                    selected
                      ? "bg-navy text-white"
                      : "text-navy hover:bg-navy/[0.06]",
                  )}
                >
                  <span className="truncate">{type}</span>
                  {selected && <Check className="size-3.5 shrink-0" aria-hidden />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

type ContactFormProps = {
  /**
   * "compact" keeps only name, email, phone and a short message, and files the
   * enquiry under `insuranceType` (e.g. a claim from the home page banner).
   */
  variant?: "full" | "compact";
  /** Tighter spacing and 3-column business/cover row so embedded cards stay short. */
  dense?: boolean;
  insuranceType?: string;
  messageLabel?: string;
  submitLabel?: string;
};

export function ContactForm({
  variant = "full",
  dense = false,
  insuranceType,
  messageLabel = "Tell us more about what you need",
  submitLabel = "Submit",
}: ContactFormProps = {}) {
  const compact = variant === "compact";
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);

  if (state.status === "success") {
    const [heading, mainMessage] = contactPage.success;
    return (
      <div className="flex flex-col items-center py-6 text-center sm:py-8" role="status">
        <span className="flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
          <CheckCircle2 className="size-9" strokeWidth={1.75} />
        </span>
        <h3 className="mt-6 max-w-[24ch] text-2xl leading-snug text-balance text-navy">
          {heading}
        </h3>
        {mainMessage && (
          <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-muted-foreground">
            {mainMessage}
          </p>
        )}
        <div className="mt-6 w-full max-w-sm rounded-xl border border-navy/10 bg-[#f7f8fa] px-4 py-3.5 text-sm text-navy/80">
          <p>Need urgent help?</p>
          <a
            href={contact.phoneHref}
            className="mt-1 inline-flex items-center gap-2 font-button text-[15px] font-medium text-navy underline-offset-4 transition-colors hover:underline"
          >
            <Phone className="size-4" aria-hidden />
            {contact.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    // The compact form keeps first/last name side by side even on phones, so it stays short.
    <form
      action={formAction}
      className={cn(
        "grid sm:grid-cols-2",
        compact ? "grid-cols-2 gap-3.5 sm:gap-4" : dense ? "gap-x-4 gap-y-3.5" : "gap-x-5 gap-y-5",
      )}
      noValidate
    >
      {!compact && !dense && <SectionLabel>Your details</SectionLabel>}

      <Field
        label="First name"
        name="firstName"
        placeholder="First name"
        icon={compact ? undefined : User}
        required
        dense={dense}
        autoComplete="given-name"
        error={state.errors?.firstName}
      />
      <Field
        label="Last name"
        name="lastName"
        placeholder="Last name"
        icon={compact ? undefined : User}
        required
        dense={dense}
        autoComplete="family-name"
        error={state.errors?.lastName}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        placeholder="you@example.com.au"
        icon={Mail}
        required
        dense={dense}
        autoComplete="email"
        error={state.errors?.email}
        className={cn(compact && "col-span-2 sm:col-span-1")}
      />
      <Field
        label="Phone number"
        name="phone"
        type="tel"
        placeholder="04XX XXX XXX"
        icon={Phone}
        required
        dense={dense}
        autoComplete="tel"
        error={state.errors?.phone}
        className={cn(compact && "col-span-2 sm:col-span-1")}
      />

      {compact ? (
        insuranceType && <input type="hidden" name="insuranceType" value={insuranceType} />
      ) : (
        <div className={cn("grid gap-x-4 gap-y-3.5 sm:col-span-2", dense ? "sm:grid-cols-[1.1fr_0.75fr_1.5fr]" : "sm:grid-cols-2 sm:gap-x-5 sm:gap-y-5")}>
          {!dense && (
            <div className="pt-2 sm:col-span-2">
              <SectionLabel>Business &amp; cover</SectionLabel>
            </div>
          )}

          <Field
            label="Business Name"
            name="businessName"
            placeholder="Optional"
            icon={Building2}
            dense={dense}
            autoComplete="organization"
          />
          <Field
            label="ABN"
            name="abn"
            placeholder="Optional"
            icon={FileText}
            dense={dense}
          />

          <InsuranceSelect dense={dense} defaultValue={insuranceType} />
        </div>
      )}

      <label className={cn("group block", compact ? "col-span-2" : "sm:col-span-2")}>
        <span className={cn("block text-[13px] font-medium tracking-[0.01em] text-navy/85", dense ? "mb-1" : "mb-1.5")}>
          {messageLabel}
        </span>
        <textarea
          name="message"
          rows={compact ? 3 : dense ? 2 : 4}
          placeholder={compact ? "Tell us a little about what you need…" : "Share a few details about what you’d like to protect…"}
          className={cn(inputBase, dense ? "py-2.5" : "py-3", "resize-y px-4")}
        />
      </label>

      {state.status === "error" && (
        <div
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2"
          role="alert"
        >
          {contactPage.error.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}

      <div
        className={cn(
          "flex flex-col-reverse gap-3 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between",
          compact && "col-span-2",
        )}
      >
        <p className="text-xs text-navy/50">
          Fields marked <span className="font-medium text-red-600">*</span> are required
        </p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-navy px-8 font-button text-[15px] font-medium text-white shadow-[0_12px_28px_-14px_rgba(10,31,68,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep hover:shadow-[0_16px_32px_-14px_rgba(10,31,68,0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:pointer-events-none disabled:opacity-60"
        >
          {pending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : null}
          <span>{submitLabel}</span>
          {!pending && (
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          )}
        </button>
      </div>
    </form>
  );
}

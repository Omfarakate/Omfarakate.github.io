"use client";

import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { z } from "zod";
import {
  isConfiguredEmail,
  isConfiguredPhone,
  isConfiguredUrl,
  isPlaceholder,
  profile,
} from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

const DEFAULT_SUBJECT = "Software Engineer Opportunity";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .pipe(z.email("Please enter a valid email address."))
    .refine((value) => value.length <= 254, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject (at least 3 characters).")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters so I have enough context.")
    .max(2000, "Message must be 2,000 characters or fewer."),
});

type ContactFormValues = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

function extractFieldErrors(error: z.ZodError<ContactFormValues>): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as keyof ContactFormValues | undefined;
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return errors;
}

type SubmitStatus =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success"; name: string; email: string }
  | { state: "fallback"; email: string }
  | { state: "error"; message: string };

function buildMailtoHref(
  to: string,
  subjectText: string,
  bodyText: string
): string {
  return `mailto:${to}?subject=${encodeURIComponent(
    subjectText.trim() || "Hello Om"
  )}&body=${encodeURIComponent(bodyText)}`;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState(DEFAULT_SUBJECT);
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [draftCopied, setDraftCopied] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  const emailConfigured = isConfiguredEmail(profile.email);
  const phoneConfigured = isConfiguredPhone(profile.phone);
  const githubConfigured = isConfiguredUrl(profile.githubUrl);
  const linkedinConfigured = isConfiguredUrl(profile.linkedinUrl);

  const web3formsKey = (
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
    profile.contact.web3formsAccessKey ||
    ""
  ).trim();
  const directSendEnabled = Boolean(web3formsKey) && !isPlaceholder(web3formsKey);

  const clearFieldFeedback = (field: keyof ContactFormValues) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status.state !== "idle" && status.state !== "sending") {
      setStatus({ state: "idle" });
    }
  };

  const getFormattedBody = (name: string, email: string, msg: string) => {
    const senderLine = [name.trim(), email.trim() ? `(${email.trim()})` : ""]
      .filter(Boolean)
      .join(" ");

    return [msg.trim() || "Hi Om,", senderLine ? `\n— ${senderLine}` : ""]
      .filter(Boolean)
      .join("\n");
  };

  const formattedBody = getFormattedBody(senderName, senderEmail, message);
  const mailtoHref = buildMailtoHref(profile.email, subject, formattedBody);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = contactSchema.safeParse({
      name: senderName,
      email: senderEmail,
      subject,
      message,
    });

    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      setStatus({ state: "idle" });
      return;
    }

    setFieldErrors({});
    const valid = parsed.data;

    if (!directSendEnabled) {
      const validatedBody = getFormattedBody(
        valid.name,
        valid.email,
        valid.message
      );
      window.location.href = buildMailtoHref(
        profile.email,
        valid.subject,
        validatedBody
      );
      setStatus({ state: "fallback", email: profile.email });
      return;
    }

    setStatus({ state: "sending" });

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          from_name: `${profile.name} Portfolio`,
          name: valid.name,
          email: valid.email,
          replyto: valid.email,
          subject: valid.subject,
          message: valid.message,
          botcheck,
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !result?.success) {
        setStatus({
          state: "error",
          message:
            result?.message ||
            "Could not send your message right now. Please try the email app or copy the draft below.",
        });
        return;
      }

      setStatus({ state: "success", name: valid.name, email: valid.email });
      setSenderName("");
      setSenderEmail("");
      setSubject(DEFAULT_SUBJECT);
      setMessage("");
      setBotcheck("");
    } catch {
      setStatus({
        state: "error",
        message:
          "Network error — your message wasn't sent. You can open it in your email app or copy the draft below.",
      });
    }
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${profile.email}\nSubject: ${subject.trim()}\n\n${formattedBody}`
      );
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in insecure contexts.
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in insecure contexts.
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <Reveal>
          <SectionHeader
            id="contact-heading"
            index="07"
            title={profile.contact.heading}
            subtitle={profile.contact.description}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Email Card */}
            <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent-text">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-subtle">
                  Email
                </p>
                {emailConfigured ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block break-all text-sm font-medium text-foreground transition-colors hover:text-accent-text"
                  >
                    {profile.email}
                  </a>
                ) : (
                  <p className="mt-1 break-all font-mono text-sm text-muted">
                    {profile.email}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-line pt-4">
                {emailConfigured ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-text hover:underline"
                  >
                    Send email
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-subtle">
                    Set in data/profile.ts
                  </span>
                )}

                {emailConfigured ? (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="ml-auto inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs text-muted transition-colors hover:border-line-strong hover:text-foreground cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-accent-text"
                          aria-hidden="true"
                        />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                ) : null}
              </div>
            </div>

            {/* Phone Card */}
            <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent-text">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-subtle">
                  Phone
                </p>
                {phoneConfigured ? (
                  <a
                    href={profile.phoneHref}
                    className="mt-1 block break-all text-sm font-medium text-foreground transition-colors hover:text-accent-text"
                  >
                    {profile.phone}
                  </a>
                ) : (
                  <p className="mt-1 break-all font-mono text-sm text-muted">
                    {profile.phone}
                  </p>
                )}
              </div>

              <div className="mt-5 border-t border-line pt-4">
                {phoneConfigured ? (
                  <a
                    href={profile.phoneHref}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-text hover:underline"
                  >
                    Call now
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-subtle">
                    Set in data/profile.ts
                  </span>
                )}
              </div>
            </div>

            {/* GitHub Card */}
            <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent-text">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-subtle">
                  GitHub
                </p>
                {githubConfigured ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block break-all text-sm font-medium text-foreground transition-colors hover:text-accent-text"
                  >
                    {profile.githubUrl.replace(/^https?:\/\/(www\.)?/, "")}
                  </a>
                ) : (
                  <p className="mt-1 break-all font-mono text-sm text-muted">
                    {profile.githubUrl}
                  </p>
                )}
              </div>

              <div className="mt-5 border-t border-line pt-4">
                {githubConfigured ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open GitHub profile in a new tab"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-text hover:underline"
                  >
                    View profile
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-subtle">
                    Set in data/profile.ts
                  </span>
                )}
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent-text">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-subtle">
                  LinkedIn
                </p>
                {linkedinConfigured ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block break-all text-sm font-medium text-foreground transition-colors hover:text-accent-text"
                  >
                    {profile.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "")}
                  </a>
                ) : (
                  <p className="mt-1 break-all font-mono text-sm text-muted">
                    {profile.linkedinUrl}
                  </p>
                )}
              </div>

              <div className="mt-5 border-t border-line pt-4">
                {linkedinConfigured ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open LinkedIn profile in a new tab"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-text hover:underline"
                  >
                    Connect on LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-subtle">
                    Set in data/profile.ts
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Direct contact form (Web3Forms) with mailto / copy fallback */}
          {emailConfigured || directSendEnabled ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8"
            >
              {/* Hidden honeypot field for spam bots */}
              <input
                type="text"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={botcheck}
                onChange={(event) => setBotcheck(event.target.value)}
                className="hidden"
              />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-foreground sm:text-lg">
                    {directSendEnabled ? "Send a Message" : "Quick Message"}
                  </h3>
                  <p className="mt-0.5 text-sm text-subtle">
                    {directSendEnabled
                      ? "Goes straight to my inbox — include your email so I can reply directly."
                      : "Draft a note below — opens directly in your email app with your details prefilled."}
                  </p>
                </div>
                <span className="font-mono text-xs text-accent-text">
                  {directSendEnabled
                    ? `to: ${profile.email}`
                    : `mailto: ${profile.email}`}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-subtle"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? "contact-name-error" : undefined
                    }
                    value={senderName}
                    onChange={(event) => {
                      setSenderName(event.target.value);
                      clearFieldFeedback("name");
                    }}
                    placeholder="Alex"
                    className={`mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle/70 transition-colors focus:outline-none ${
                      fieldErrors.name
                        ? "border-red-500/60 focus:border-red-500"
                        : "border-line focus:border-accent"
                    }`}
                  />
                  {fieldErrors.name ? (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      {fieldErrors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-subtle"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? "contact-email-error" : undefined
                    }
                    value={senderEmail}
                    onChange={(event) => {
                      setSenderEmail(event.target.value);
                      clearFieldFeedback("email");
                    }}
                    placeholder="alex@company.com"
                    className={`mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle/70 transition-colors focus:outline-none ${
                      fieldErrors.email
                        ? "border-red-500/60 focus:border-red-500"
                        : "border-line focus:border-accent"
                    }`}
                  />
                  {fieldErrors.email ? (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-medium text-subtle"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={
                    fieldErrors.subject ? "contact-subject-error" : undefined
                  }
                  value={subject}
                  onChange={(event) => {
                    setSubject(event.target.value);
                    clearFieldFeedback("subject");
                  }}
                  placeholder={DEFAULT_SUBJECT}
                  className={`mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle/70 transition-colors focus:outline-none ${
                    fieldErrors.subject
                      ? "border-red-500/60 focus:border-red-500"
                      : "border-line focus:border-accent"
                  }`}
                />
                {fieldErrors.subject ? (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-medium text-subtle"
                  >
                    Message
                  </label>
                  <span
                    className={`font-mono text-[11px] ${
                      message.trim().length > 2000
                        ? "text-red-600 dark:text-red-400"
                        : "text-subtle"
                    }`}
                  >
                    {message.trim().length} / 2000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? "contact-message-error" : undefined
                  }
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    clearFieldFeedback("message");
                  }}
                  placeholder="Hi Om, I came across your portfolio and wanted to discuss..."
                  className={`mt-1.5 w-full resize-y rounded-lg border bg-background px-3.5 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-subtle/70 transition-colors focus:outline-none ${
                    fieldErrors.message
                      ? "border-red-500/60 focus:border-red-500"
                      : "border-line focus:border-accent"
                  }`}
                />
                {fieldErrors.message ? (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              {status.state === "success" ? (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-accent-border bg-accent-soft px-4 py-3 text-sm text-foreground"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <span>
                    Message sent! Thanks{status.name ? `, ${status.name}` : ""}.
                    I&apos;ll reply to{" "}
                    <span className="font-medium">{status.email}</span> soon.
                  </span>
                </div>
              ) : null}

              {status.state === "fallback" ? (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-accent-border bg-accent-soft px-4 py-3 text-sm text-foreground"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <span>
                    Your email app should open with a draft addressed to{" "}
                    <span className="font-medium">{status.email}</span>. If it
                    didn&apos;t open, click <span className="font-medium">Copy Draft</span>{" "}
                    below and email me directly.
                  </span>
                </div>
              ) : null}

              {status.state === "error" ? (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{status.message}</span>
                </div>
              ) : null}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status.state === "sending"}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70 dark:text-slate-950 cursor-pointer"
                >
                  {status.state === "sending" ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {directSendEnabled ? "Send Message" : "Open in Email App"}
                    </>
                  )}
                </button>

                {directSendEnabled && emailConfigured ? (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent-text"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Open in Email App
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent-text cursor-pointer"
                >
                  {draftCopied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-accent-text"
                        aria-hidden="true"
                      />
                      Draft Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Draft
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";
import {
  isConfiguredEmail,
  isConfiguredPhone,
  isConfiguredUrl,
  profile,
} from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("Software Engineer Opportunity");
  const [message, setMessage] = useState("");
  const [draftCopied, setDraftCopied] = useState(false);

  const emailConfigured = isConfiguredEmail(profile.email);
  const phoneConfigured = isConfiguredPhone(profile.phone);
  const githubConfigured = isConfiguredUrl(profile.githubUrl);
  const linkedinConfigured = isConfiguredUrl(profile.linkedinUrl);

  const formattedBody = [
    message.trim() || "Hi Om,",
    senderName.trim() ? `\n— ${senderName.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject.trim() || "Hello Om"
  )}&body=${encodeURIComponent(formattedBody)}`;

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

          {/* Quick mailto message composer */}
          {emailConfigured ? (
            <div className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-foreground sm:text-lg">
                    Quick Message
                  </h3>
                  <p className="mt-0.5 text-sm text-subtle">
                    Draft a note below — opens directly in your email app with
                    subject prefilled (no account needed).
                  </p>
                </div>
                <span className="font-mono text-xs text-accent-text">
                  mailto: {profile.email}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-subtle"
                  >
                    Your name (optional)
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                    placeholder="Alex"
                    className="mt-1.5 w-full rounded-lg border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle/70 transition-colors focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs font-medium text-subtle"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    placeholder="Software Engineer Opportunity"
                    className="mt-1.5 w-full rounded-lg border border-line bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle/70 transition-colors focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium text-subtle"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Hi Om, I came across your portfolio and wanted to discuss..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-line bg-background px-3.5 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-subtle/70 transition-colors focus:border-accent focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover dark:text-slate-950"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Open in Email App
                </a>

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
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock, Layers, Scale, Target, X } from "lucide-react";
import { useEffect } from "react";
import { isConfiguredUrl, type ProjectItem } from "@/data/profile";
import { GitHubIcon, GitLabIcon } from "./Icons";
import { SmartActionLink } from "./SmartActionLink";

interface ProjectNotesDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectNotesDrawer({
  project,
  onClose,
}: ProjectNotesDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && project.notes ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          className="fixed inset-0 z-[80] flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-line bg-surface shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-accent-text">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Architecture Notes</span>
                  <span className="text-subtle">· {project.year}</span>
                </div>
                <h2
                  id="drawer-project-title"
                  className="mt-1.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
                >
                  {project.name}
                </h2>
                {project.subtitle ? (
                  <p className="mt-0.5 text-sm text-subtle">
                    {project.subtitle}
                  </p>
                ) : null}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture notes"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-background text-muted transition-colors hover:border-line-strong hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 space-y-8">
              {/* Problem */}
              <section aria-labelledby="notes-problem-heading">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-text">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <h3 id="notes-problem-heading">Problem</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {project.notes.problem}
                </p>
              </section>

              {/* Design Decisions */}
              <section aria-labelledby="notes-decisions-heading">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-text">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <h3 id="notes-decisions-heading">Key Design Decisions</h3>
                </div>
                <div className="mt-4 space-y-3.5">
                  {project.notes.decisions.map((decision) => (
                    <div
                      key={decision.title}
                      className="rounded-xl border border-line bg-background p-4 sm:p-5"
                    >
                      <h4 className="text-sm font-semibold text-foreground">
                        {decision.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {decision.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Trade-offs */}
              <section aria-labelledby="notes-tradeoffs-heading">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-text">
                  <Scale className="h-4 w-4" aria-hidden="true" />
                  <h3 id="notes-tradeoffs-heading">Trade-offs &amp; Engineering Notes</h3>
                </div>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                  {project.notes.tradeoffs.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Stack */}
              <section aria-labelledby="notes-stack-heading">
                <h3
                  id="notes-stack-heading"
                  className="font-mono text-xs font-semibold uppercase tracking-wider text-subtle"
                >
                  Stack
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-line bg-surface-subtle px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Footer links */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-background/60 px-6 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-3">
                {isConfiguredUrl(project.demoUrl) ? (
                  <SmartActionLink
                    url={project.demoUrl}
                    label={`${project.name} live demo`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover dark:text-slate-950"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </SmartActionLink>
                ) : project.demoLabel ? (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-4 py-2 text-sm font-medium text-accent-text">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {project.demoLabel}
                  </span>
                ) : null}

                <SmartActionLink
                  url={project.codeUrl}
                  label={`${project.name} source code`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent-text"
                >
                  {project.codeHost === "gitlab" ? (
                    <GitLabIcon className="h-4 w-4" />
                  ) : (
                    <GitHubIcon className="h-4 w-4" />
                  )}
                  {project.codeLabel ?? "Source Code"}
                </SmartActionLink>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-sm font-medium text-subtle transition-colors hover:text-foreground cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}


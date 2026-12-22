"use client";

import { ArrowUpRight, BookOpen, Clock, FolderGit2 } from "lucide-react";
import { useState } from "react";
import {
  isConfiguredUrl,
  isPlaceholder,
  profile,
  type ProjectItem,
} from "@/data/profile";
import { MyStepDiagram, SyncLabDiagram } from "./ArchitectureDiagram";
import { GitHubIcon, GitLabIcon } from "./Icons";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";
import { ProjectNotesDrawer } from "./ProjectNotesDrawer";
import { SectionHeader } from "./SectionHeader";
import { SmartActionLink } from "./SmartActionLink";
import { SpotlightCard } from "./SpotlightCard";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-line bg-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <Reveal>
          <SectionHeader
            id="projects-heading"
            index="03"
            title="Projects"
            subtitle="Selected systems focused on real-time collaboration, modular architecture, and strict data integrity."
          />
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 gap-8">
          {profile.projects.map((project) => {
            const pendingPlaceholders = [
              isPlaceholder(project.demoUrl) ? project.demoUrl : null,
              isPlaceholder(project.codeUrl) ? project.codeUrl : null,
            ].filter(Boolean);

            return (
              <StaggerItem key={project.id}>
                <SpotlightCard className="group flex w-full flex-col rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:border-accent-border hover:shadow-sm sm:p-8 xl:p-9">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
                        <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                          {project.name}
                        </h3>
                        {project.subtitle ? (
                          <p className="mt-1 text-sm font-medium text-accent-text sm:text-[0.9375rem]">
                            {project.subtitle}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:shrink-0">
                      {project.status ? (
                        <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-text">
                          {project.status}
                        </span>
                      ) : null}
                      <span className="rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-subtle">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2.5 text-sm leading-relaxed text-muted md:grid-cols-2">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {project.id === "synclab" ? <SyncLabDiagram /> : null}
                  {project.id === "mystep" ? <MyStepDiagram /> : null}

                  <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 lg:flex-row lg:items-center lg:justify-between">
                    <ul
                      aria-label={`${project.name} technologies`}
                      className="flex flex-wrap gap-2"
                    >
                      {project.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-line bg-surface-subtle px-2.5 py-1 font-mono text-xs text-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col items-start gap-2 lg:items-end">
                      <div className="flex flex-wrap items-center gap-3">
                        {project.notes ? (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-4 py-2 text-sm font-medium text-accent-text transition-colors hover:bg-accent hover:text-white dark:hover:text-slate-950 cursor-pointer"
                          >
                            <BookOpen className="h-4 w-4" aria-hidden="true" />
                            Read Architecture Notes
                          </button>
                        ) : null}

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
                          <span
                            aria-label={`${project.name} demo status: ${project.demoLabel}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-accent-border bg-surface-subtle px-4 py-2 text-sm font-medium text-muted"
                          >
                            <Clock className="h-4 w-4 text-accent-text" aria-hidden="true" />
                            {project.demoLabel}
                          </span>
                        ) : (
                          <SmartActionLink
                            url={project.demoUrl}
                            label={`${project.name} live demo`}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover dark:text-slate-950"
                          >
                            Live Demo
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </SmartActionLink>
                        )}

                        <SmartActionLink
                          url={project.codeUrl}
                          label={`${project.name} source code${project.codeHost === "gitlab" ? " on GitLab" : ""}`}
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

                      {pendingPlaceholders.length > 0 ? (
                        <p className="font-mono text-[11px] text-subtle">
                          Links to configure: {pendingPlaceholders.join(" · ")}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>

      <ProjectNotesDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

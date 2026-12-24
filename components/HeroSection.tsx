import { ArrowDownRight, Download /*, Layers, Lock, Terminal */ } from "lucide-react";
import { isConfiguredUrl, profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { HeroReveal } from "./MotionPrimitives";
import { SmartActionLink } from "./SmartActionLink";

export function HeroSection() {
  const hasPlaceholderLinks =
    !isConfiguredUrl(profile.resumeUrl) ||
    !isConfiguredUrl(profile.githubUrl) ||
    !isConfiguredUrl(profile.linkedinUrl);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-20"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1520px]">
        <div className="grid grid-cols-1 items-center gap-10">
          <div className="lg:col-span-7">
            <HeroReveal delay={0}>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1 font-mono text-xs font-medium text-accent-text">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {profile.title}
              </div>
            </HeroReveal>

            <HeroReveal delay={0.06}>
              <h1
                id="hero-heading"
                className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-[4.25rem] xl:leading-[1.05]"
              >
                {profile.name}
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.12}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg xl:text-xl">
                {profile.tagline}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-accent-hover dark:text-slate-950"
                >
                  View Projects
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <SmartActionLink
                  url={profile.resumeUrl}
                  label="Download Resume"
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent-text"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </SmartActionLink>

                <SmartActionLink
                  url={profile.githubUrl}
                  label="GitHub"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:border-line-strong hover:text-foreground"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </SmartActionLink>

                <SmartActionLink
                  url={profile.linkedinUrl}
                  label="LinkedIn"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:border-line-strong hover:text-foreground"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </SmartActionLink>
              </div>

              {hasPlaceholderLinks ? (
                <p className="mt-4 font-mono text-xs text-subtle">
                  Placeholders pending in{" "}
                  <code className="rounded bg-surface-subtle px-1.5 py-0.5 text-foreground">
                    data/profile.ts
                  </code>
                  :{" "}
                  {[
                    !isConfiguredUrl(profile.resumeUrl) && profile.resumeUrl,
                    !isConfiguredUrl(profile.githubUrl) && profile.githubUrl,
                    !isConfiguredUrl(profile.linkedinUrl) && profile.linkedinUrl,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              ) : null}
            </HeroReveal>
          </div>

          {/* <HeroReveal delay={0.22} className="lg:col-span-5">
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-7 xl:p-8">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="font-mono text-xs font-medium text-subtle">
                  system.overview
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-text">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      API &amp; Query Performance
                    </p>
                    <p className="mt-0.5 text-xs text-subtle">
                      30+ REST endpoints · 36% faster avg response
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-text">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Auth &amp; Access Control
                    </p>
                    <p className="mt-0.5 text-xs text-subtle">
                      JWT authentication · Role-based permissions
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-text">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Production SaaS &amp; AI
                    </p>
                    <p className="mt-0.5 text-xs text-subtle">
                      Next.js · NestJS · SQL · Docker · OpenAI API · K8S
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5">
                <div className="rounded-lg bg-surface-subtle p-3">
                  <p className="font-mono text-lg font-semibold text-foreground">
                    1,000+
                  </p>
                  <p className="mt-0.5 text-xs text-subtle">
                    Active SaaS users
                  </p>
                </div>
                <div className="rounded-lg bg-surface-subtle p-3">
                  <p className="font-mono text-lg font-semibold text-foreground">
                    180+
                  </p>
                  <p className="mt-0.5 text-xs text-subtle">
                    LeetCode solved
                  </p>
                </div>
              </div>
            </div>
          </HeroReveal> */}
        </div>
      </div>
    </section>
  );
}


import { Briefcase, Calendar, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { UrlShortenerDiagram } from "./ArchitectureDiagram";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-line py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <Reveal>
          <SectionHeader id="experience-heading" index="04" title="Experience" />
        </Reveal>

        <div className="relative space-y-6 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-line sm:before:left-[23px]">
          {profile.experience.map((job, index) => (
            <Reveal key={`${job.company}-${index}`} delay={0.06}>
              <article className="relative pl-12 sm:pl-16">
                <span
                  className="absolute left-0 top-1 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text sm:h-12 sm:w-12"
                  aria-hidden="true"
                >
                  <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>

                <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        {job.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-accent-text">
                        {job.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-subtle">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-subtle px-2.5 py-1">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {job.locationType}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-subtle px-2.5 py-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {job.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-line pt-5 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                    {job.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {job.company === "Hidden Brains Infotech" ? (
                    <UrlShortenerDiagram />
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


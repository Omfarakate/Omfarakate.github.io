import { GraduationCap, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-line bg-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <Reveal>
          <SectionHeader id="education-heading" index="05" title="Education" />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-center">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent-text">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>

              <div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {profile.education.institution}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-subtle">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.education.location}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profile.education.degrees.map((degree) => (
                <div
                  key={degree.degree}
                  className="rounded-xl border border-line bg-background p-5"
                >
                  <p className="text-base font-semibold text-foreground">
                    {degree.degree}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-subtle">{degree.period}</span>
                    <span className="rounded-md border border-accent-border bg-accent-soft px-2.5 py-1 font-medium text-accent-text">
                      CGPA {degree.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


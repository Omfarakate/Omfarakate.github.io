import { Award } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-line py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <Reveal>
          <SectionHeader id="skills-heading" index="06" title="Skills" />
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((group) => (
            <StaggerItem key={group.category} className="flex">
              <div className="flex w-full flex-col rounded-xl border border-line bg-surface p-5 sm:p-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-text">
                  {group.category}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-background px-2.5 py-1 text-sm text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-accent-border bg-accent-soft p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-surface text-accent-text">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-text">
                  Achievement
                </p>
                <p className="mt-1 text-base font-semibold text-foreground">
                  {profile.achievement.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {profile.achievement.detail}
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 self-start rounded-full border border-accent-border bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-accent-text sm:self-center">
              {profile.achievement.badge}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

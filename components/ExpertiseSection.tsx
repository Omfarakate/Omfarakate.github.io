import { Cloud, Code2, Server } from "lucide-react";
import { type ExpertiseIcon, profile } from "@/data/profile";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";
import { SpotlightCard } from "./SpotlightCard";

function renderExpertiseIcon(icon: ExpertiseIcon) {
  switch (icon) {
    case "backend":
      return <Server className="h-5 w-5" aria-hidden="true" />;
    case "frontend":
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
    case "cloud-ai":
      return <Cloud className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-line py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <Reveal>
          <SectionHeader
            id="expertise-heading"
            index="02"
            title="Expertise"
            subtitle="Core engineering areas across backend systems, modern web interfaces, and cloud-native AI integration."
          />
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {profile.expertise.map((card) => (
            <StaggerItem key={card.title} className="flex">
              <SpotlightCard className="group flex w-full flex-col rounded-xl border border-line bg-surface p-6 transition-all duration-200 hover:border-accent-border hover:shadow-sm">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent-text">
                  {renderExpertiseIcon(card.icon)}
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {card.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-subtle">
                  {card.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-line mt-auto">
                  {card.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md bg-surface-subtle px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

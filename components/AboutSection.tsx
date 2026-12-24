import { profile } from "@/data/profile";
import { Reveal } from "./MotionPrimitives";
import { SectionHeader } from "./SectionHeader";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line bg-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12 xl:gap-16">
          <Reveal delay={0.05} className="lg:col-span-6">
            <SectionHeader id="about-heading" index="01" title="About Me" />
            <div className="max-w-3xl space-y-4">
              {profile.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-[1.8] text-muted sm:text-[1.0625rem] xl:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <dl className="flex h-full flex-col justify-between divide-y divide-line rounded-2xl border border-line bg-surface shadow-sm">
              {profile.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-1 items-center justify-between gap-6 px-6 py-5 sm:px-8 sm:py-6"
                >
                  <dt className="font-mono text-sm text-subtle">{item.label}</dt>
                  <dd className="text-right text-base font-semibold text-foreground sm:text-lg">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

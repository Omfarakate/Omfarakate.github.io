interface SectionHeaderProps {
  id?: string;
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({
  id,
  index,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-wider text-accent-text">
          {index}
        </span>
        <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
      </div>
      <h2
        id={id}
        className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-subtle sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

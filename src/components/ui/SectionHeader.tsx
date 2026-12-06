interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center gap-3">
      {eyebrow && (
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gradient">
        {title}
      </h2>
      {description && (
        <p className="max-w-xl text-muted text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

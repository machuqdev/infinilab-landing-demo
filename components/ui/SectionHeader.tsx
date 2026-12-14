interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#0052CC] mb-4">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl sm:text-4xl font-semibold text-[#0f172a] leading-tight mb-4">
        {title}
      </h2>
      {description ? (
        <p className="text-base text-slate-600 leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}

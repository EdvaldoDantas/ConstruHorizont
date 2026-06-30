type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-brand-secondary">
        {eyebrow}
      </p>
      <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">{title}</h2>
      {description ? <p className="text-gray-600">{description}</p> : null}
    </div>
  );
}

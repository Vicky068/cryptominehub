export function DashboardPageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">{eyebrow}</p>
      <h1 className="text-3xl font-semibold tracking-tight text-ink-950">{title}</h1>
      {description && <p className="mt-2 text-base text-ink-600">{description}</p>}
    </div>
  );
}

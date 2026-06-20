interface FormCardProps {
  title?: string;
  children: React.ReactNode;
}

export function FormCard({ title, children }: FormCardProps) {
  return (
    <section className="rounded-2xl border border-border bg-bg-surface p-6 shadow-card sm:p-8">
      {title && (
        <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

export function Section({
  eyebrow,
  title,
  children,
  className = '',
  id,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-20 ${className}`}>
      <div className="shell">
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h2 className="display-title mb-8 max-w-4xl text-balance text-3xl font-semibold md:mb-10 md:text-5xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

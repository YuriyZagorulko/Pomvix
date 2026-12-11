export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  /** Optional actions (buttons) shown under the description. */
  children?: React.ReactNode;
}) {
  return (
    <section className="pt-32 pb-8 md:pt-44 md:pb-12">
      <div className="shell max-w-4xl">
        <p className="eyebrow mb-6">{eyebrow}</p>
        <h1 className="display-title text-balance text-4xl font-semibold sm:text-5xl md:text-7xl">
          {title}
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">{description}</p>
        {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
      </div>
    </section>
  );
}

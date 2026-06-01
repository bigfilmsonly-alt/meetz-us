type RailProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  href?: string;
};

export function Rail({ title, subtitle, children, className = "", href }: RailProps) {
  return (
    <section className={`${className}`}>
      <div className="flex items-end justify-between mb-5 px-1">
        <div>
          <h2 className="font-display text-2xl font-semibold text-cream tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-dim mt-0.5">{subtitle}</p>
          )}
        </div>
        {href && (
          <a
            href={href}
            className="text-xs font-medium text-gold/80 hover:text-gold transition-colors tracking-wide"
          >
            See all
          </a>
        )}
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
        {children}
      </div>
    </section>
  );
}

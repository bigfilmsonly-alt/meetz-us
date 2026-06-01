type StatRowProps = {
  items: { label: string; value: string }[];
  className?: string;
};

export function StatRow({ items, className = "" }: StatRowProps) {
  return (
    <div
      className={`flex items-center gap-6 ${className}`}
    >
      {items.map((item, i) => (
        <div key={i} className="flex flex-col items-center text-center">
          <span className="text-lg font-display font-semibold text-cream">
            {item.value}
          </span>
          <span className="text-[11px] font-body text-dim tracking-wide uppercase">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

type ChipProps = {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
};

export function Chip({ children, active, onClick, className = "" }: ChipProps) {
  const base = active
    ? "bg-gold/15 text-gold border-gold/30"
    : "bg-surf-2/60 text-dim border-line-soft hover:border-line hover:text-cream/80";

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-body font-medium tracking-wide transition-all duration-200 ${base} ${className}`}
    >
      {children}
    </button>
  );
}

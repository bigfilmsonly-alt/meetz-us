type ChipProps = {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
};

export function Chip({ children, active, onClick, className = "" }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-body font-medium tracking-wide transition-all duration-300 backdrop-blur-sm ${
        active
          ? "bg-gold/15 text-gold border border-gold/30 shadow-[0_0_12px_rgba(201,162,75,0.15)]"
          : "bg-surf-2/40 text-dim border border-line-soft hover:border-gold/20 hover:text-cream/80 hover:bg-surf-2/60"
      } ${className}`}
    >
      {children}
    </button>
  );
}

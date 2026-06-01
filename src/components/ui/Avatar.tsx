type AvatarProps = {
  initials: string;
  gradient: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
};

export function Avatar({
  initials,
  gradient,
  size = "md",
  className = "",
}: AvatarProps) {
  const sizeClasses = {
    sm: "w-9 h-9 text-xs",
    md: "w-12 h-12 text-sm",
    lg: "w-20 h-20 text-xl",
    xl: "w-28 h-28 text-3xl",
  };

  return (
    <div
      className={`relative flex items-center justify-center rounded-full font-display font-semibold text-cream/90 ${sizeClasses[size]} ${className}`}
      style={{ background: gradient }}
      aria-hidden="true"
    >
      {/* Inner highlight */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 via-transparent to-black/20" />
      {/* Gold ring */}
      <div className="absolute inset-[-2px] rounded-full border border-gold/20" />
      <span className="relative z-10">{initials}</span>
    </div>
  );
}

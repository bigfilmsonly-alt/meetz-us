type VerifiedBadgeProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
  showLabel?: boolean;
};

export function VerifiedBadge({
  size = "md",
  className = "",
  showLabel = false,
}: VerifiedBadgeProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      title="Verified identity"
    >
      <svg
        className={`${sizeClasses[size]} flex-shrink-0`}
        viewBox="0 0 24 24"
        fill="none"
        aria-label="Verified"
        role="img"
      >
        <circle cx="12" cy="12" r="11" fill="url(#badge-gold)" />
        <path
          d="M8.5 12.5L10.5 14.5L15.5 9.5"
          stroke="#0B0908"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="badge-gold" x1="0" y1="0" x2="24" y2="24">
            <stop stopColor="#E8CE94" />
            <stop offset="0.55" stopColor="#C9A24B" />
            <stop offset="1" stopColor="#9C7726" />
          </linearGradient>
        </defs>
      </svg>
      {showLabel && (
        <span className="text-xs font-medium text-gold tracking-wide">
          Verified
        </span>
      )}
    </span>
  );
}

import { type ButtonHTMLAttributes } from "react";

type GhostButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  size?: "sm" | "md" | "lg";
};

export function GhostButton({
  children,
  href,
  size = "md",
  className = "",
  ...props
}: GhostButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  const base = `inline-flex items-center justify-center gap-2 rounded-[13px] font-body font-medium tracking-wide border border-line text-cream/80 transition-all duration-200 hover:border-gold/40 hover:text-cream active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${sizeClasses[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={base}>
        {children}
      </a>
    );
  }

  return (
    <button className={base} {...props}>
      {children}
    </button>
  );
}

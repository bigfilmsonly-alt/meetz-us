import { type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  size?: "sm" | "md" | "lg";
};

export function Button({
  children,
  href,
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const sizeClasses = {
    sm: "px-5 py-2 text-sm",
    md: "px-7 py-3 text-sm",
    lg: "px-9 py-4 text-base",
  };

  const base = `inline-flex items-center justify-center gap-2 rounded-[13px] font-body font-semibold tracking-wide text-noir transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${sizeClasses[size]} ${className}`;

  const style = { background: "var(--grad-gold)" };

  if (href) {
    return (
      <a href={href} className={base} style={style}>
        {children}
      </a>
    );
  }

  return (
    <button className={base} style={style} {...props}>
      {children}
    </button>
  );
}

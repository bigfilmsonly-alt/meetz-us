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
  const base = `btn-ghost btn-${size} ${className}`;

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

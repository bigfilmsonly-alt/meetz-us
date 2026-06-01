import { type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
};

export function Button({
  children,
  href,
  size = "md",
  icon,
  className = "",
  ...props
}: ButtonProps) {
  const base = `btn-primary btn-${size} ${className}`;

  const inner = (
    <>
      {icon}
      {children}
      <svg
        className="w-3.5 h-3.5 opacity-60 -mr-1 transition-transform duration-300 group-hover:translate-x-0.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
      </svg>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`group ${base}`}>
        {inner}
      </a>
    );
  }

  return (
    <button className={`group ${base}`} {...props}>
      {inner}
    </button>
  );
}

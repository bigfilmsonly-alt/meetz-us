type CardProps = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  padding?: boolean;
};

export function Card({
  children,
  className = "",
  href,
  padding = true,
}: CardProps) {
  const base = `rounded-[18px] border border-line-soft bg-surf/80 backdrop-blur-sm transition-all duration-300 hover:border-line hover:bg-surf-2/60 ${padding ? "p-5" : ""} ${className}`;

  if (href) {
    return (
      <a href={href} className={`block ${base}`}>
        {children}
      </a>
    );
  }

  return <div className={base}>{children}</div>;
}

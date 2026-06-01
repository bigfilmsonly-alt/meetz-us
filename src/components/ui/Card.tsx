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
  const base = `card-luxe ${padding ? "p-6" : ""} ${className}`;

  if (href) {
    return (
      <a href={href} className={`block ${base}`}>
        {children}
      </a>
    );
  }

  return <div className={base}>{children}</div>;
}

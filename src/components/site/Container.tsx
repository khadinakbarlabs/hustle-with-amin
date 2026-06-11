import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}

export function Container({ children, className = "", wide = false }: ContainerProps) {
  const max = wide ? "max-w-[1400px]" : "max-w-[1180px]";
  return (
    <div className={`${max} mx-auto px-6 md:px-10 ${className}`}>{children}</div>
  );
}

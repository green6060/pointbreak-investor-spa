import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface SectionProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
  id?: string;
}

export function Section({
  children,
  className,
  animate = true,
  id,
}: SectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  if (!animate) {
    return (
      <section id={id} className={cn("py-20 lg:py-32", className)}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
      </section>
    );
  }

  return (
    <section id={id} className={cn("py-20 lg:py-32", className)}>
      <div
        ref={ref}
        className={cn(
          "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
        )}
      >
        {children}
      </div>
    </section>
  );
}

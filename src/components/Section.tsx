import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({
  id,
  title,
  subtitle,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("mb-12", className)}>
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}

interface SectionProps {
  id: string;
  ariaLabelledBy: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  ariaLabelledBy,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn("scroll-mt-24 py-20", className)}
    >
      <div className="mx-auto max-w-5xl px-6">{children}</div>
    </section>
  );
}

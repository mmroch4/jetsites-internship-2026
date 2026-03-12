import type { HTMLAttributes } from "react";
import { cn } from "~/utils/cn";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
} & HTMLAttributes<HTMLElement>;

export function Section({ children, className, ...props }: SectionProps) {
  return (
    <section className={cn("bg-white pb-24 pt-px", className)} {...props}>
      {children}
    </section>
  );
}

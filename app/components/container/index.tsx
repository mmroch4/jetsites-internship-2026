import type { HTMLAttributes } from "react";
import { cn } from "~/utils/cn";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
} & HTMLAttributes<HTMLElement>;

export function Container({ children, className, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "w-full max-w-[996px] px-4 mx-auto md:px-5.5 xl:max-w-[1276px]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

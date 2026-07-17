import type { ReactNode } from "react";
import clsx from "clsx";

type RegisterStepCardProps = {
  children: ReactNode;
  className?: string;
};

export function RegisterStepCard({ children, className }: RegisterStepCardProps) {
  return (
    <div className={clsx("merchant-card w-full p-8 sm:p-10", className)}>
      {children}
    </div>
  );
}

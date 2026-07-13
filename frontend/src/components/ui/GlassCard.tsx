import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  grain?: boolean;
  hover?: boolean;
  receipt?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export function GlassCard({
  children,
  className,
  grain = false,
  hover = false,
  receipt = false,
  padding = "md",
  ...props
}: GlassCardProps) {
  const paddings = {
    none: "",
    sm: "p-3",
    md: "p-5",
    lg: "p-7",
  };

  return (
    <div
      className={cn(
        "relative rounded-xl overflow-hidden",
        receipt ? "receipt-ticket" : "surface-elevated",
        paddings[padding],
        grain && "grain",
        hover && "transition-all duration-200 hover:shadow-md hover:-translate-y-px cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info" | "neutral";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

const variants: Record<BadgeVariant, string> = {
  default: "bg-primary/10 text-primary border border-primary/15",
  success: "bg-credit/10 text-credit border border-credit/15",
  warning: "bg-amber-50 text-amber-700 border border-amber-200/60 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800/40",
  danger: "bg-debt/10 text-debt border border-debt/15",
  info: "bg-accent text-accent-foreground border border-border",
  neutral: "bg-muted text-muted-foreground border border-border/60",
};

export function Badge({ children, variant = "default", dot = false, className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium uppercase tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            variant === "success" && "bg-credit",
            variant === "warning" && "bg-amber-500",
            variant === "danger" && "bg-debt",
            variant === "info" && "bg-primary",
            variant === "default" && "bg-primary",
            variant === "neutral" && "bg-muted-foreground"
          )}
        />
      )}
      {children}
    </span>
  );
}

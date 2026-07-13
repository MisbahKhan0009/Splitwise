import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const sizes = {
  sm: { mark: "w-7 h-7", text: "text-sm" },
  md: { mark: "w-9 h-9", text: "text-base" },
  lg: { mark: "w-11 h-11", text: "text-lg" },
};

export function BrandLogo({ size = "md", showText = true, className }: BrandLogoProps) {
  const s = sizes[size];

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        className={cn(
          s.mark,
          "rounded-lg bg-primary flex items-center justify-center flex-shrink-0 shadow-sm"
        )}
        aria-hidden
      >
        <svg viewBox="0 0 32 32" className="w-[55%] h-[55%]" fill="none">
          <path
            d="M8 6h16a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z"
            fill="hsl(var(--primary-foreground))"
            fillOpacity="0.15"
          />
          <path
            d="M16 6v20M10 12h5M10 16h4M21 12h-2M21 16h-3"
            stroke="hsl(var(--primary-foreground))"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M16 6v20"
            stroke="hsl(var(--primary-foreground))"
            strokeWidth="1.25"
            strokeDasharray="2 2"
            strokeOpacity="0.6"
          />
        </svg>
      </div>
      {showText && (
        <span className={cn("font-display font-semibold tracking-tight", s.text)}>
          SplitWise<span className="text-primary">+</span>
        </span>
      )}
    </div>
  );
}

import { cn, getInitials } from "@/lib/utils";

interface AvatarProps {
  name: string;
  src?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizes = {
  xs: "w-6 h-6 text-[10px]",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-xl",
};

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const sizeClass = sizes[size];

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn(
          "rounded-full object-cover bg-muted ring-2 ring-white/50 flex-shrink-0",
          sizeClass,
          className
        )}
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
    );
  }

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center font-semibold flex-shrink-0",
        "bg-primary/10 text-primary ring-2 ring-white/50",
        sizeClass,
        className
      )}
      aria-label={name}
    >
      {getInitials(name)}
    </div>
  );
}

interface AvatarGroupProps {
  users: { name: string; avatar?: string }[];
  max?: number;
  size?: "xs" | "sm" | "md";
}

export function AvatarGroup({ users, max = 3, size = "sm" }: AvatarGroupProps) {
  const visible = users.slice(0, max);
  const remaining = users.length - max;

  return (
    <div className="flex items-center">
      {visible.map((u, i) => (
        <div key={i} className={cn("ring-2 ring-background rounded-full -ml-2 first:ml-0")}>
          <Avatar name={u.name} src={u.avatar} size={size} />
        </div>
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            "ring-2 ring-background rounded-full -ml-2",
            "flex items-center justify-center bg-muted text-muted-foreground font-medium",
            size === "xs" ? "w-6 h-6 text-[9px]" : size === "sm" ? "w-8 h-8 text-xs" : "w-10 h-10 text-sm"
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}

import { Bell, Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Avatar } from "@/components/ui/Avatar";
import { currentUser, notifications } from "@/data/dummy";
import { cn } from "@/lib/utils";

const routeTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/groups": "My Groups",
  "/expenses": "Expenses",
  "/settlements": "Settlements",
  "/analytics": "Analytics",
  "/activity": "Activity",
  "/notifications": "Notifications",
  "/profile": "Profile",
  "/settings": "Settings",
  "/about": "About",
};

interface TopBarProps {
  onCommandOpen: () => void;
}

export function TopBar({ onCommandOpen }: TopBarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const unread = notifications.filter((n) => !n.read).length;

  const title = Object.entries(routeTitles).find(([path]) =>
    location.pathname.startsWith(path)
  )?.[1] ?? "SplitWise+";

  return (
    <header className="h-16 flex items-center justify-between px-6 lg:px-8 border-b border-border surface flex-shrink-0">
      <motion.h1
        key={title}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-lg font-semibold tracking-tight"
      >
        {title}
      </motion.h1>

      <div className="flex items-center gap-2">
        <button
          onClick={onCommandOpen}
          className={cn(
            "hidden sm:flex items-center gap-2 px-3 h-9 rounded-lg",
            "bg-muted/50 hover:bg-muted text-muted-foreground text-sm",
            "transition-colors duration-150 border border-border"
          )}
          aria-label="Open command palette"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="text-xs">Search</span>
          <div className="flex items-center gap-0.5 ml-1">
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-card border border-border">⌘</kbd>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-card border border-border">K</kbd>
          </div>
        </button>

        <button
          onClick={() => navigate("/notifications")}
          className="relative w-9 h-9 rounded-lg hover:bg-muted flex items-center justify-center transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-[17px] h-[17px] text-muted-foreground" strokeWidth={1.75} />
          {unread > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-debt" />
          )}
        </button>

        <button
          onClick={() => navigate("/profile")}
          className="hover:opacity-80 transition-opacity rounded-lg"
          aria-label="Profile"
        >
          <Avatar name={currentUser.name} src={currentUser.avatar} size="sm" />
        </button>
      </div>
    </header>
  );
}

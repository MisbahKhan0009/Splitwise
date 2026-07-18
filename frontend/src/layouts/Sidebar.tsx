import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Receipt,
  BarChart3,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { currentUser, notifications } from "@/data/dummy";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/groups", icon: Users, label: "My Groups" },
  { to: "/expenses", icon: Receipt, label: "Expenses" },
  { to: "/settlements", icon: Wallet, label: "Settlements" },
  { to: "/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/activity", icon: Activity, label: "Activity" },
  { to: "/notifications", icon: Bell, label: "Notifications", badge: true },
];

const bottomItems = [
  { to: "/settings", icon: Settings, label: "Settings" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 248 }}
      transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
      className="relative z-30 flex flex-col h-full surface border-r border-border overflow-hidden flex-shrink-0"
    >
      <div className={cn("flex items-center h-16 px-4 border-b border-border", collapsed ? "justify-center" : "")}>
        <BrandLogo size="sm" showText={!collapsed} />
      </div>

      <nav className="flex-1 py-4 px-2.5 space-y-0.5 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => (
          <SidebarItem
            key={item.to}
            {...item}
            collapsed={collapsed}
            badge={item.badge ? unread : undefined}
          />
        ))}
      </nav>

      <div className="py-3 px-2.5 space-y-0.5 border-t border-border">
        {bottomItems.map((item) => (
          <SidebarItem key={item.to} {...item} collapsed={collapsed} />
        ))}

        <div className={cn(
          "flex items-center rounded-lg px-2.5 py-2.5 gap-3 mt-1",
          collapsed ? "justify-center" : ""
        )}>
          <Avatar name={currentUser.name} src={currentUser.avatar} size="sm" />
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-sm font-medium truncate">{currentUser.name}</p>
                <p className="text-xs text-muted-foreground truncate">{currentUser.email}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute -right-3.5 top-[4.5rem] z-[100] w-7 h-7 rounded-full glass-card flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-200 group"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? (
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
        )}
      </button>
    </motion.aside>
  );
}

interface SidebarItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
  collapsed: boolean;
  badge?: number;
}

function SidebarItem({ to, icon: Icon, label, collapsed, badge }: SidebarItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "group flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-150",
          collapsed ? "justify-center" : "",
          isActive
            ? "bg-primary text-primary-foreground shadow-sm shadow-primary/15"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )
      }
    >
      {({ isActive }) => (
        <>
          <div className="relative flex-shrink-0">
            <Icon className="w-[17px] h-[17px]" strokeWidth={isActive ? 2.2 : 1.75} />
            {badge != null && badge > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-0.5 rounded-full bg-debt text-debt-foreground text-[9px] font-bold flex items-center justify-center">
                {badge > 9 ? "9+" : badge}
              </span>
            )}
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex-1 truncate"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </>
      )}
    </NavLink>
  );
}

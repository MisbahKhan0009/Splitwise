import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard, Users, Receipt, BarChart3, Bell,
  Settings, Activity, Wallet, Search, ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { groups } from "@/data/dummy";

const staticCommands = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, to: "/dashboard", group: "Navigation" },
  { id: "groups", label: "My Groups", icon: Users, to: "/groups", group: "Navigation" },
  { id: "expenses", label: "Expenses", icon: Receipt, to: "/expenses", group: "Navigation" },
  { id: "settlements", label: "Settlements", icon: Wallet, to: "/settlements", group: "Navigation" },
  { id: "analytics", label: "Analytics", icon: BarChart3, to: "/analytics", group: "Navigation" },
  { id: "activity", label: "Activity Feed", icon: Activity, to: "/activity", group: "Navigation" },
  { id: "notifications", label: "Notifications", icon: Bell, to: "/notifications", group: "Navigation" },
  { id: "settings", label: "Settings", icon: Settings, to: "/settings", group: "Navigation" },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const groupCommands = groups.map((g) => ({
    id: `group-${g.id}`,
    label: g.name,
    icon: Users,
    to: `/groups/${g.id}`,
    group: "Groups",
  }));

  const allCommands = [...staticCommands, ...groupCommands];

  const filtered = query.trim()
    ? allCommands.filter((c) =>
        c.label.toLowerCase().includes(query.toLowerCase())
      )
    : allCommands;

  const grouped = filtered.reduce<Record<string, typeof filtered>>((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  const flat = Object.values(grouped).flat();

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, flat.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      const item = flat[selectedIndex];
      if (item) {
        navigate(item.to);
        onClose();
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  let flatIndex = 0;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -12 }}
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 z-50 w-full max-w-lg"
          >
            <div className="glass-card rounded-2xl overflow-hidden shadow-2xl border border-border/50">
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border/40">
                <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search pages, groups..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  aria-label="Command palette search"
                />
                <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted border border-border text-muted-foreground">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-72 overflow-y-auto py-2">
                {flat.length === 0 ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    No results for "{query}"
                  </div>
                ) : (
                  Object.entries(grouped).map(([groupName, items]) => (
                    <div key={groupName}>
                      <div className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                        {groupName}
                      </div>
                      {items.map((item) => {
                        const idx = flatIndex++;
                        const isSelected = idx === selectedIndex;
                        return (
                          <button
                            key={item.id}
                            className={cn(
                              "w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors",
                              isSelected ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent/50"
                            )}
                            onClick={() => {
                              navigate(item.to);
                              onClose();
                            }}
                            onMouseEnter={() => setSelectedIndex(idx)}
                          >
                            <item.icon className="w-4 h-4 flex-shrink-0" strokeWidth={1.8} />
                            <span className="flex-1">{item.label}</span>
                            {isSelected && <ArrowRight className="w-3.5 h-3.5 opacity-50" />}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="px-4 py-2 border-t border-border/40 flex items-center gap-4 text-[10px] text-muted-foreground">
                <span><kbd className="font-mono">↑↓</kbd> navigate</span>
                <span><kbd className="font-mono">↵</kbd> open</span>
                <span><kbd className="font-mono">esc</kbd> close</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

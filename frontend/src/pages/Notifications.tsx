import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Receipt, Users, CheckCircle, MessageSquare, Mail, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { notifications as initialNotifications } from "@/data/dummy";
import { formatRelative } from "@/lib/utils";
import type { NotificationType } from "@/types";

const iconMap: Record<NotificationType, React.ElementType> = {
  expense_added: Receipt,
  member_joined: Users,
  settlement: CheckCircle,
  invitation: Mail,
  message: MessageSquare,
};

const variantMap: Record<NotificationType, string> = {
  expense_added: "bg-blue-50 text-blue-600",
  member_joined: "bg-purple-50 text-purple-600",
  settlement: "bg-emerald-50 text-emerald-600",
  invitation: "bg-amber-50 text-amber-600",
  message: "bg-slate-50 text-slate-600",
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

export function Notifications() {
  const [notifs, setNotifs] = useState(initialNotifications);

  const markAll = () => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  const markOne = (id: string) =>
    setNotifs((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));

  const unread = notifs.filter((n) => !n.read).length;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Notifications</h2>
          <p className="text-muted-foreground text-sm mt-0.5">
            {unread} unread notification{unread !== 1 ? "s" : ""}
          </p>
        </div>
        {unread > 0 && (
          <Button variant="ghost" size="sm" onClick={markAll} leftIcon={<Check className="w-3.5 h-3.5" />}>
            Mark all read
          </Button>
        )}
      </div>

      {notifs.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications"
          description="You're all caught up. Notifications will appear here."
        />
      ) : (
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-2">
          {notifs.map((n) => {
            const Icon = iconMap[n.type];
            const iconClass = variantMap[n.type];
            return (
              <motion.div key={n.id} variants={fadeUp}>
                <div
                  className={`relative rounded-2xl overflow-hidden transition-all ${
                    n.read ? "opacity-60" : ""
                  }`}
                  onClick={() => markOne(n.id)}
                >
                  <GlassCard padding="sm" hover className="cursor-pointer">
                    {!n.read && (
                      <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-primary" />
                    )}
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${iconClass}`}>
                        <Icon className="w-4 h-4" strokeWidth={1.8} />
                      </div>
                      <div className="flex-1 min-w-0 pr-4">
                        <p className="text-sm font-medium">{n.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{n.body}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-[11px] text-muted-foreground">{formatRelative(n.createdAt)}</span>
                          {n.groupName && (
                            <>
                              <span className="text-[11px] text-muted-foreground">·</span>
                              {n.groupId && (
                                <Link
                                  to={`/groups/${n.groupId}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="text-[11px] text-primary hover:underline"
                                >
                                  {n.groupName}
                                </Link>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}

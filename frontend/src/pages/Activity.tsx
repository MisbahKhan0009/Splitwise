import { motion } from "framer-motion";
import { Activity as ActivityIcon, Receipt, Users, Wallet, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { GlassCard } from "@/components/ui/GlassCard";
import { Avatar } from "@/components/ui/Avatar";
import { EmptyState } from "@/components/ui/EmptyState";
import { activities } from "@/data/dummy";
import { formatRelative } from "@/lib/utils";
import type { ActivityType } from "@/types";

const iconMap: Record<ActivityType, React.ElementType> = {
  expense_created: Receipt,
  expense_updated: Receipt,
  expense_deleted: Receipt,
  settlement_created: Wallet,
  member_joined: Users,
  member_left: Users,
  group_created: Plus,
};

const colorMap: Record<ActivityType, string> = {
  expense_created: "bg-blue-50 text-blue-600",
  expense_updated: "bg-amber-50 text-amber-600",
  expense_deleted: "bg-rose-50 text-rose-600",
  settlement_created: "bg-emerald-50 text-emerald-600",
  member_joined: "bg-purple-50 text-purple-600",
  member_left: "bg-slate-50 text-slate-600",
  group_created: "bg-indigo-50 text-indigo-600",
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

export function Activity() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Activity Feed</h2>
        <p className="text-muted-foreground text-sm mt-0.5">Recent activity across all your groups</p>
      </div>

      {activities.length === 0 ? (
        <EmptyState
          icon={ActivityIcon}
          title="No activity yet"
          description="Activity from your groups will appear here."
        />
      ) : (
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[22px] top-0 bottom-0 w-px bg-border/50" />

          <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-4">
            {activities.map((a) => {
              const Icon = iconMap[a.type];
              const colorClass = colorMap[a.type];
              return (
                <motion.div key={a.id} variants={fadeUp} className="flex gap-4 relative">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 z-10 ${colorClass}`}>
                    <Icon className="w-4.5 h-4.5" strokeWidth={1.8} />
                  </div>
                  <div className="flex-1 pb-1">
                    <GlassCard padding="sm">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <Avatar name={a.actorName} src={a.actorAvatar} size="xs" />
                          <p className="text-sm leading-relaxed flex-1">
                            <span className="font-medium">{a.actorName}</span>{" "}
                            <span className="text-muted-foreground">{a.description}</span>
                          </p>
                        </div>
                        <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                          {formatRelative(a.createdAt)}
                        </span>
                      </div>
                      {a.groupName && (
                        <Link
                          to={`/groups/${a.groupId}`}
                          className="text-[11px] text-primary hover:underline mt-1.5 inline-block"
                        >
                          {a.groupName}
                        </Link>
                      )}
                    </GlassCard>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      )}
    </div>
  );
}

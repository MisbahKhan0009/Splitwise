import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Plus, Users, ArrowUpRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { GlassCard } from "@/components/ui/GlassCard";
import { AvatarGroup } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { GroupIcon } from "@/components/ui/GroupIcon";
import { CreateGroupDialog } from "@/features/groups/CreateGroupDialog";
import { groups } from "@/data/dummy";
import { formatCurrency, formatDate, getBalanceColor } from "@/lib/utils";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function Groups() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-7 w-32 rounded-lg bg-muted animate-pulse" />
            <div className="h-4 w-48 rounded-lg bg-muted animate-pulse" />
          </div>
          <div className="h-9 w-28 rounded-xl bg-muted animate-pulse" />
        </div>
        <div className="h-10 w-full rounded-xl bg-muted animate-pulse" />
        <div className="grid md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  const filtered = groups.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">My Groups</h2>
          <p className="text-muted-foreground text-sm mt-0.5">
            Manage your shared expense groups
          </p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setCreateOpen(true)}>New Group</Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search groups..."
          className="w-full pl-9 pr-4 h-10 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No groups found"
          description="Create your first group to start splitting expenses with friends."
          action={{ label: "Create Group", onClick: () => {} }}
        />
      ) : (
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-2 gap-4"
        >
          {filtered.map((group) => (
            <motion.div key={group.id} variants={fadeUp}>
              <Link to={`/groups/${group.id}`}>
                <GlassCard hover className="h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-muted flex items-center justify-center flex-shrink-0">
                        <GroupIcon icon={group.icon} className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[15px] leading-tight">{group.name}</h3>
                        {group.description && (
                          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                            {group.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div className="flex items-center justify-between">
                    <AvatarGroup
                      users={group.members.map((m) => ({ name: m.name, avatar: m.avatar }))}
                      max={4}
                    />
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">your balance</p>
                      <p className={`text-sm font-semibold numeric ${getBalanceColor(group.myBalance)}`}>
                        {group.myBalance === 0
                          ? "settled up"
                          : `${group.myBalance > 0 ? "+" : ""}${formatCurrency(group.myBalance)}`}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{group.totalExpenses} expenses</span>
                    <span className="numeric">{formatCurrency(group.totalAmount)} total</span>
                    <span>Created {formatDate(group.createdAt)}</span>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>

    <CreateGroupDialog open={createOpen} onClose={() => setCreateOpen(false)} />
    </>
  );
}

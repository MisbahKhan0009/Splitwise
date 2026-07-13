import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Receipt, Users, BarChart3,
  MessageSquare, Wallet, Plus, Settings2,
  Camera, Palette, Crown, Shield, UserPlus,
  Circle, Clock, Search,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { GroupIcon } from "@/components/ui/GroupIcon";
import { groups, expenses, settlements, messages } from "@/data/dummy";
import {
  cn, formatCurrency, formatDate, formatRelative,
  getBalanceColor, categoryConfig,
} from "@/lib/utils";
import { GroupChat } from "@/features/chat/GroupChat";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
} from "recharts";

type Panel = "chat" | "expenses" | "members" | "balances" | "settlements" | "analytics" | "settings";

const SIDEBAR_ITEMS: { id: Panel; label: string; icon: React.ElementType }[] = [
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "expenses", label: "Expenses", icon: Receipt },
  { id: "members", label: "Members", icon: Users },
  { id: "balances", label: "Balances", icon: Wallet },
  { id: "settlements", label: "Settlements", icon: Wallet },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings2 },
];

const PIE_COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ec4899", "#14b8a6", "#8b5cf6"];
const GROUP_COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ec4899", "#14b8a6", "#8b5cf6", "#f43f5e", "#06b6d4"];

export function GroupDetail() {
  const { id } = useParams<{ id: string }>();
  const [panel, setPanel] = useState<Panel>("chat");

  const group = groups.find((g) => g.id === id);
  if (!group) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <p className="text-muted-foreground">Group not found.</p>
        <Link to="/groups">
          <Button variant="secondary" leftIcon={<ArrowLeft className="w-4 h-4" />}>Back to Groups</Button>
        </Link>
      </div>
    );
  }

  const groupExpenses = expenses.filter((e) => e.groupId === id);
  const groupSettlements = settlements.filter((s) => s.groupId === id);
  const groupMessages = messages.filter((m) => m.groupId === id);
  const onlineCount = group.members.filter((m) => m.isOnline).length;

  const catData = Object.entries(
    groupExpenses.reduce<Record<string, number>>((acc, e) => {
      acc[e.category] = (acc[e.category] ?? 0) + e.amount;
      return acc;
    }, {})
  ).map(([cat, amount]) => ({ name: categoryConfig[cat as keyof typeof categoryConfig]?.label ?? cat, value: amount }));

  return (
    <div className="flex h-[calc(100vh-6.5rem)] -m-6 overflow-hidden">
      {/* Left sidebar — messenger style */}
      <aside className="w-[72px] flex flex-col items-center py-4 gap-1 glass border-r border-border/30 flex-shrink-0">
        {/* Back button */}
        <Link to="/groups" className="mb-3">
          <div className="w-10 h-10 rounded-xl hover:bg-accent/60 flex items-center justify-center transition-colors">
            <ArrowLeft className="w-4 h-4 text-muted-foreground" />
          </div>
        </Link>

        {/* Nav items */}
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = panel === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setPanel(item.id)}
              className={cn(
                "relative w-10 h-10 rounded-xl flex items-center justify-center transition-all group",
                isActive
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/60"
              )}
              title={item.label}
              aria-label={item.label}
            >
              <item.icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.2 : 1.6} />
              {isActive && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-primary"
                  transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                />
              )}
              {/* Tooltip */}
              <span className="absolute left-full ml-2 px-2 py-1 rounded-lg bg-popover border border-border text-xs font-medium opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-lg">
                {item.label}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Group info panel — secondary sidebar */}
      <div className="w-[260px] flex flex-col border-r border-border/30 glass overflow-hidden flex-shrink-0">
        {/* Cover / Group header */}
        <div className="relative h-28 flex-shrink-0 overflow-hidden">
          {group.coverUrl ? (
            <img
              src={group.coverUrl}
              alt=""
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              className="w-full h-full"
              style={{ background: `linear-gradient(135deg, ${group.themeColor ?? '#6366f1'}30, ${group.themeColor ?? '#6366f1'}10)` }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />

          {/* Group icon overlay */}
          <div className="absolute bottom-3 left-4 flex items-end gap-3">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center glass border-2 border-background/50"
              style={{ background: `${group.themeColor ?? '#6366f1'}20` }}
            >
              <GroupIcon icon={group.icon} className="w-5 h-5" style={{ color: group.themeColor ?? '#6366f1' }} />
            </div>
            <div className="pb-0.5">
              <h2 className="text-sm font-bold leading-tight text-foreground">{group.name}</h2>
              <p className="text-[11px] text-muted-foreground">{group.members.length} members</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="px-4 py-3 space-y-2 border-b border-border/30">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Total spent</span>
            <span className="font-semibold numeric">{formatCurrency(group.totalAmount, "USD", true)}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Your balance</span>
            <span className={cn("font-semibold numeric", getBalanceColor(group.myBalance))}>
              {group.myBalance === 0 ? "settled" : formatCurrency(group.myBalance)}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Online now</span>
            <span className="flex items-center gap-1 font-medium">
              <Circle className="w-2 h-2 fill-emerald-500 text-emerald-500" />
              {onlineCount}
            </span>
          </div>
        </div>

        {/* Members list */}
        <div className="flex-1 overflow-y-auto scrollbar-hide px-3 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground px-1 mb-2">
            Members ({group.members.length})
          </p>
          <div className="space-y-0.5">
            {group.members.map((m) => (
              <div
                key={m.userId}
                className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-accent/40 transition-colors"
              >
                <div className="relative flex-shrink-0">
                  <Avatar name={m.name} src={m.avatar} size="sm" />
                  {m.isOnline && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-background" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate">{m.name}</p>
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                    {m.role === "admin" && <Crown className="w-2.5 h-2.5 text-amber-500" />}
                    {m.role === "moderator" && <Shield className="w-2.5 h-2.5 text-blue-500" />}
                    {m.isOnline ? "Online" : m.lastSeen ? formatRelative(m.lastSeen) : "Offline"}
                  </p>
                </div>
                <span className={cn("text-[10px] font-semibold numeric", getBalanceColor(m.balance))}>
                  {m.balance === 0 ? "" : formatCurrency(m.balance)}
                </span>
              </div>
            ))}
          </div>

          {/* Quick action */}
          <button className="w-full mt-3 flex items-center gap-2 px-2 py-2 rounded-xl text-xs text-primary hover:bg-primary/10 transition-colors font-medium">
            <UserPlus className="w-3.5 h-3.5" />
            Invite member
          </button>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={panel}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.18 }}
            className="flex-1 overflow-y-auto flex flex-col"
          >
            {panel === "chat" && (
              <div className="flex-1 flex flex-col">
                <GroupChat messages={groupMessages} groupId={id!} />
              </div>
            )}
            {panel === "expenses" && <ExpensesPanel expenses={groupExpenses} groupId={id!} />}
            {panel === "members" && <MembersPanel members={group.members} />}
            {panel === "balances" && <BalancesPanel members={group.members} />}
            {panel === "settlements" && <SettlementsPanel settlements={groupSettlements} />}
            {panel === "analytics" && <AnalyticsPanel expenses={groupExpenses} catData={catData} />}
            {panel === "settings" && <SettingsPanel group={group} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Panels ───────────────────────────────────────────────────────────────────

function ExpensesPanel({ expenses: exp, groupId }: { expenses: typeof expenses; groupId: string }) {
  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-[15px]">Expenses</h3>
        <Link to={`/expenses/new?group=${groupId}`}>
          <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>Add</Button>
        </Link>
      </div>
      {exp.length === 0 ? (
        <EmptyState icon={Receipt} title="No expenses yet" description="Add your first expense to this group." />
      ) : (
        <div className="space-y-2">
          {exp.map((e) => {
            const cat = categoryConfig[e.category];
            return (
              <Link key={e.id} to={`/expenses/${e.id}`}>
                <GlassCard hover padding="sm" className="flex items-center gap-3">
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0", cat.bg, cat.color)}>
                    <Receipt className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{e.title}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {e.paidByName} · {formatDate(e.createdAt)}
                    </p>
                  </div>
                  <span className="text-sm font-semibold numeric">{formatCurrency(e.amount)}</span>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MembersPanel({ members }: { members: typeof groups[0]["members"] }) {
  const [search, setSearch] = useState("");
  const filtered = members.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-[15px]">Members ({members.length})</h3>
        <Button size="sm" variant="secondary" leftIcon={<UserPlus className="w-3.5 h-3.5" />}>Invite</Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search members..."
          className="w-full pl-8 pr-4 h-9 rounded-xl bg-muted/60 border border-border/50 text-xs outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
        />
      </div>

      <div className="space-y-2">
        {filtered.map((m) => (
          <GlassCard key={m.userId} padding="sm" className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <Avatar name={m.name} src={m.avatar} size="md" />
              {m.isOnline && (
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-background" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-medium">{m.name}</p>
                {m.role === "admin" && <Crown className="w-3 h-3 text-amber-500" />}
                {m.role === "moderator" && <Shield className="w-3 h-3 text-blue-500" />}
              </div>
              <p className="text-xs text-muted-foreground">{m.email}</p>
              <div className="flex items-center gap-2 mt-1">
                {m.isOnline ? (
                  <Badge variant="success" dot>Online</Badge>
                ) : (
                  <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />
                    {m.lastSeen ? formatRelative(m.lastSeen) : "Offline"}
                  </span>
                )}
                <Badge variant="neutral" className="capitalize text-[10px]">{m.role}</Badge>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <span className={cn("text-sm font-semibold numeric", getBalanceColor(m.balance))}>
                {m.balance === 0 ? "settled" : formatCurrency(m.balance)}
              </span>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

function BalancesPanel({ members }: { members: typeof groups[0]["members"] }) {
  return (
    <div className="p-5 space-y-4">
      <h3 className="font-semibold text-[15px]">Balances</h3>
      <GlassCard>
        <div className="space-y-4">
          {members.map((m) => (
            <div key={m.userId} className="flex items-center gap-3">
              <Avatar name={m.name} src={m.avatar} size="sm" />
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium">{m.name}</span>
                  <span className={cn("numeric font-semibold", getBalanceColor(m.balance))}>
                    {m.balance > 0 ? "+" : ""}{formatCurrency(m.balance)}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(Math.abs(m.balance) / 200 * 100, 100)}%` }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className={cn("h-full rounded-full", m.balance >= 0 ? "bg-emerald-500" : "bg-rose-500")}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

function SettlementsPanel({ settlements: settles }: { settlements: typeof settlements }) {
  return (
    <div className="p-5 space-y-4">
      <h3 className="font-semibold text-[15px]">Settlements</h3>
      {settles.length === 0 ? (
        <EmptyState icon={Wallet} title="No settlements" description="Settlements will appear here." />
      ) : (
        <div className="space-y-2">
          {settles.map((s) => (
            <GlassCard key={s.id} padding="sm" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                <Wallet className="w-3.5 h-3.5 text-emerald-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{s.fromUserName} paid {s.toUserName}</p>
                <p className="text-[11px] text-muted-foreground">{formatDate(s.settledAt)}{s.note ? ` · ${s.note}` : ""}</p>
              </div>
              <span className="text-sm font-semibold numeric text-emerald-500">{formatCurrency(s.amount)}</span>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}

function AnalyticsPanel({ expenses: exp, catData }: { expenses: typeof expenses; catData: { name: string; value: number }[] }) {
  const total = exp.reduce((s, e) => s + e.amount, 0);
  return (
    <div className="p-5 space-y-4">
      <h3 className="font-semibold text-[15px]">Analytics</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <GlassCard>
          <p className="text-xs text-muted-foreground mb-3">Category Breakdown</p>
          {catData.length === 0 ? (
            <p className="text-sm text-muted-foreground">No data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={catData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                  {catData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip
                  formatter={(v: number) => [formatCurrency(v)]}
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: "11px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-muted-foreground mb-3">Summary</p>
          <div className="space-y-2.5">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total</span>
              <span className="font-bold numeric">{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Count</span>
              <span className="font-semibold">{exp.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Average</span>
              <span className="font-semibold numeric">{exp.length > 0 ? formatCurrency(total / exp.length) : "0"}</span>
            </div>
            <div className="h-px bg-border/40 my-2" />
            {catData.map((c, i) => (
              <div key={c.name} className="flex justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                  <span className="text-muted-foreground">{c.name}</span>
                </div>
                <span className="numeric text-muted-foreground">{formatCurrency(c.value)}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function SettingsPanel({ group }: { group: typeof groups[0] }) {
  const [themeColor, setThemeColor] = useState(group.themeColor ?? "#6366f1");

  return (
    <div className="p-5 space-y-5">
      <h3 className="font-semibold text-[15px]">Group Settings</h3>

      {/* Cover photo */}
      <GlassCard>
        <p className="text-xs font-medium text-muted-foreground mb-3">Cover Photo</p>
        <div className="relative h-32 rounded-xl overflow-hidden bg-muted">
          {group.coverUrl ? (
            <img src={group.coverUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <Camera className="w-6 h-6" />
            </div>
          )}
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
            <div className="px-3 py-1.5 rounded-lg bg-black/50 text-white text-xs font-medium flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" />
              Change cover
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Group info */}
      <GlassCard>
        <p className="text-xs font-medium text-muted-foreground mb-3">Group Info</p>
        <div className="space-y-3">
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Name</label>
            <input
              defaultValue={group.name}
              className="w-full h-9 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div>
            <label className="text-[11px] text-muted-foreground block mb-1">Description</label>
            <textarea
              defaultValue={group.description}
              rows={2}
              className="w-full px-3 py-2 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring resize-none"
            />
          </div>
        </div>
      </GlassCard>

      {/* Theme color */}
      <GlassCard>
        <div className="flex items-center gap-2 mb-3">
          <Palette className="w-4 h-4 text-muted-foreground" />
          <p className="text-xs font-medium text-muted-foreground">Group Theme</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {GROUP_COLORS.map((c) => (
            <button
              key={c}
              onClick={() => setThemeColor(c)}
              className={cn(
                "w-8 h-8 rounded-xl transition-all flex items-center justify-center",
                themeColor === c ? "ring-2 ring-offset-2 ring-offset-background scale-110" : "hover:scale-105"
              )}
              style={{ background: c, boxShadow: themeColor === c ? `0 0 12px ${c}60` : undefined }}
              aria-label={`Select color ${c}`}
            >
              {themeColor === c && <div className="w-2 h-2 rounded-full bg-white" />}
            </button>
          ))}
        </div>
        {/* Preview */}
        <div className="mt-3 h-8 rounded-lg" style={{ background: `linear-gradient(135deg, ${themeColor}30, ${themeColor}10)` }} />
      </GlassCard>

      {/* Group icon */}
      <GlassCard>
        <p className="text-xs font-medium text-muted-foreground mb-3">Group Icon</p>
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ background: `${themeColor}20` }}
          >
            <GroupIcon icon={group.icon} className="w-7 h-7" style={{ color: themeColor }} />
          </div>
          <Button size="sm" variant="secondary">Change Icon</Button>
        </div>
      </GlassCard>

      {/* Danger */}
      <GlassCard>
        <p className="text-xs font-medium text-rose-400 mb-3">Danger Zone</p>
        <div className="space-y-2">
          <button className="w-full text-left px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/15 text-rose-400 text-xs font-medium transition-colors">
            Leave group
          </button>
          <button className="w-full text-left px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/15 text-rose-400 text-xs font-medium transition-colors">
            Delete group
          </button>
        </div>
      </GlassCard>
    </div>
  );
}

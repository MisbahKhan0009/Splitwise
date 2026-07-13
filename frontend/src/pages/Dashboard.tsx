import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  TrendingUp, TrendingDown, Users, Receipt,
  ArrowUpRight, Plus,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from "recharts";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SkeletonDashboard } from "@/components/ui/Skeleton";
import { GroupIcon } from "@/components/ui/GroupIcon";
import {
  currentUser, groups, expenses, analytics,
} from "@/data/dummy";
import {
  cn, formatCurrency, formatDate,
  getBalanceColor, categoryConfig,
} from "@/lib/utils";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <SkeletonDashboard />;

  const totalOwed = analytics.totalOwed;
  const totalOwedToYou = analytics.totalOwedToYou;
  const totalSpent = analytics.totalSpent;

  const recentExpenses = expenses.slice(0, 4);

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-6xl mx-auto"
    >
      {/* Greeting */}
      <motion.div variants={fadeUp} className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            Good morning, {currentUser.name.split(" ")[0]}
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Your shared finances at a glance.
          </p>
        </div>
        <Link to="/expenses/new">
          <Button leftIcon={<Plus className="w-4 h-4" />}>Add Expense</Button>
        </Link>
      </motion.div>

      {/* Stats Row */}
      <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Spent"
          value={formatCurrency(totalSpent)}
          icon={Receipt}
          trend="+12% this month"
          trendUp
        />
        <StatCard
          label="You Are Owed"
          value={formatCurrency(totalOwedToYou)}
          icon={TrendingUp}
          valueClass="text-credit"
          trend={`across ${groups.length} groups`}
        />
        <StatCard
          label="You Owe"
          value={formatCurrency(totalOwed)}
          icon={TrendingDown}
          valueClass="text-debt"
          trend="settle up now"
        />
        <StatCard
          label="Active Groups"
          value={String(groups.length)}
          icon={Users}
          trend={`${groups.reduce((a, g) => a + g.members.length, 0)} members total`}
        />
      </motion.div>

      {/* Chart + Groups */}
      <div className="grid md:grid-cols-5 gap-4">
        {/* Spending Chart */}
        <motion.div variants={fadeUp} className="md:col-span-3">
          <GlassCard className="h-full">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-semibold text-[15px]">Monthly Spending</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Last 6 months</p>
              </div>
              <Badge variant="info">
                {formatCurrency(analytics.totalSpent, "USD", true)} total
              </Badge>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={analytics.monthlySpend} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.5} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                    fontSize: "12px",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                  }}
                  formatter={(v: number) => [formatCurrency(v), "Spent"]}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  fill="url(#spendGrad)"
                  dot={false}
                  activeDot={{ r: 4, fill: "hsl(var(--primary))" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>

        {/* Groups list */}
        <motion.div variants={fadeUp} className="md:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[15px]">Your Groups</h3>
            <Link to="/groups" className="text-xs text-primary hover:underline flex items-center gap-1">
              View all <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          {groups.slice(0, 3).map((g) => (
            <Link key={g.id} to={`/groups/${g.id}`}>
              <GlassCard padding="sm" hover className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                  <GroupIcon icon={g.icon} className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{g.name}</p>
                  <p className="text-xs text-muted-foreground">{g.members.length} members</p>
                </div>
                <span className={`text-sm font-semibold numeric ${getBalanceColor(g.myBalance)}`}>
                  {g.myBalance === 0 ? "settled" : formatCurrency(Math.abs(g.myBalance))}
                </span>
              </GlassCard>
            </Link>
          ))}
        </motion.div>
      </div>

      {/* Recent Expenses + Activity */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Recent Expenses */}
        <motion.div variants={fadeUp}>
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[15px]">Recent Expenses</h3>
              <Link to="/expenses" className="text-xs text-primary hover:underline flex items-center gap-1">
                All expenses <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {recentExpenses.map((e) => {
                const cat = categoryConfig[e.category];
                return (
                  <div key={e.id} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs flex-shrink-0 ${cat.bg} ${cat.color}`}>
                      <Receipt className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{e.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {e.paidByName} · {formatDate(e.createdAt)}
                      </p>
                    </div>
                    <span className="text-sm font-semibold numeric">{formatCurrency(e.amount)}</span>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div variants={fadeUp}>
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[15px]">Spending by Category</h3>
            </div>
            <div className="space-y-3">
              {analytics.categoryBreakdown.map((item) => {
                const cat = categoryConfig[item.category];
                return (
                  <div key={item.category} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className={cn("font-medium", cat.color)}>{cat.label}</span>
                      <span className="text-muted-foreground numeric">
                        {formatCurrency(item.amount)} · {item.percentage}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full rounded-full bg-primary/70"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ElementType;
  trend?: string;
  trendUp?: boolean;
  valueClass?: string;
}

function StatCard({ label, value, icon: Icon, trend, trendUp, valueClass }: StatCardProps) {
  return (
    <GlassCard>
      <div className="flex items-start justify-between mb-3">
        <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center">
          <Icon className="w-4 h-4 text-muted-foreground" strokeWidth={1.75} />
        </div>
      </div>
      <p className={`text-xl font-display font-semibold tracking-tight numeric ${valueClass ?? "text-foreground"}`}>
        {value}
      </p>
      <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
      {trend && (
        <p className={`text-[11px] mt-2 ${trendUp ? "text-credit" : "text-muted-foreground"}`}>
          {trend}
        </p>
      )}
    </GlassCard>
  );
}

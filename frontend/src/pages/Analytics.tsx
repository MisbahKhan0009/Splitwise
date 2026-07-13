import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from "recharts";
import { GlassCard } from "@/components/ui/GlassCard";
import { analytics, groups } from "@/data/dummy";
import { formatCurrency, categoryConfig } from "@/lib/utils";
import type { Category } from "@/types";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

const PIE_COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ec4899", "#14b8a6", "#8b5cf6"];

const groupSpendData = groups.map((g) => ({
  name: g.name.split(" ")[0],
  amount: g.totalAmount,
}));

export function Analytics() {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-5xl mx-auto space-y-6">
      <motion.div variants={fadeUp}>
        <h2 className="text-2xl font-semibold tracking-tight">Analytics</h2>
        <p className="text-muted-foreground text-sm mt-0.5">Your spending insights at a glance</p>
      </motion.div>

      {/* KPI Row */}
      <motion.div variants={fadeUp} className="grid grid-cols-3 gap-4">
        <GlassCard grain className="text-center">
          <p className="text-2xl font-bold numeric text-foreground">{formatCurrency(analytics.totalSpent, "USD", true)}</p>
          <p className="text-xs text-muted-foreground mt-1">Total Spent</p>
        </GlassCard>
        <GlassCard grain className="text-center">
          <p className="text-2xl font-bold numeric text-emerald-600">{formatCurrency(analytics.totalOwedToYou, "USD", true)}</p>
          <p className="text-xs text-muted-foreground mt-1">Owed to You</p>
        </GlassCard>
        <GlassCard grain className="text-center">
          <p className="text-2xl font-bold numeric text-rose-500">{formatCurrency(analytics.totalOwed, "USD", true)}</p>
          <p className="text-xs text-muted-foreground mt-1">You Owe</p>
        </GlassCard>
      </motion.div>

      {/* Monthly + Group Bar */}
      <div className="grid md:grid-cols-2 gap-4">
        <motion.div variants={fadeUp}>
          <GlassCard className="h-full">
            <h3 className="font-semibold text-sm mb-4">Monthly Spending</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={analytics.monthlySpend} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="ag1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.5} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: "12px" }}
                  formatter={(v: number) => [formatCurrency(v), "Spent"]}
                />
                <Area type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={2} fill="url(#ag1)" dot={false} activeDot={{ r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>

        <motion.div variants={fadeUp}>
          <GlassCard className="h-full">
            <h3 className="font-semibold text-sm mb-4">Spend by Group</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={groupSpendData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" strokeOpacity={0.5} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: "12px" }}
                  formatter={(v: number) => [formatCurrency(v), "Total"]}
                />
                <Bar dataKey="amount" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>
      </div>

      {/* Category Pie + Breakdown */}
      <motion.div variants={fadeUp} className="grid md:grid-cols-5 gap-4">
        <GlassCard className="md:col-span-2 flex items-center justify-center">
          <div className="w-full">
            <h3 className="font-semibold text-sm mb-4">By Category</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={analytics.categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="amount"
                  nameKey="category"
                >
                  {analytics.categoryBreakdown.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number) => [formatCurrency(v)]}
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="md:col-span-3">
          <h3 className="font-semibold text-sm mb-4">Category Breakdown</h3>
          <div className="space-y-3">
            {analytics.categoryBreakdown.map((item, i) => {
              const cat = categoryConfig[item.category as Category];
              return (
                <div key={item.category} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                      <span className="font-medium">{cat?.label ?? item.category}</span>
                    </div>
                    <span className="text-muted-foreground numeric">
                      {formatCurrency(item.amount)} · {item.percentage}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{ duration: 0.8, delay: 0.2 + i * 0.05 }}
                      className="h-full rounded-full"
                      style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}

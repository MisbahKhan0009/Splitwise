import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Plus, Receipt, Search } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { expenses, groups } from "@/data/dummy";
import { formatCurrency, formatDate, categoryConfig } from "@/lib/utils";
import type { Category } from "@/types";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

const ALL = "all";

export function Expenses() {
  const [search, setSearch] = useState("");
  const [selectedGroup, setSelectedGroup] = useState(ALL);
  const [selectedCategory, setSelectedCategory] = useState<Category | typeof ALL>(ALL);

  const filtered = expenses.filter((e) => {
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.paidByName.toLowerCase().includes(search.toLowerCase());
    const matchGroup = selectedGroup === ALL || e.groupId === selectedGroup;
    const matchCat = selectedCategory === ALL || e.category === selectedCategory;
    return matchSearch && matchGroup && matchCat;
  });

  const categories = [...new Set(expenses.map((e) => e.category))] as Category[];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Expenses</h2>
          <p className="text-muted-foreground text-sm mt-0.5">
            {expenses.length} total expenses across {groups.length} groups
          </p>
        </div>
        <Link to="/expenses/new">
          <Button leftIcon={<Plus className="w-4 h-4" />}>Add Expense</Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search expenses..."
            className="w-full pl-9 pr-4 h-10 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
          />
        </div>
        <select
          value={selectedGroup}
          onChange={(e) => setSelectedGroup(e.target.value)}
          className="h-10 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring text-foreground"
        >
          <option value={ALL}>All Groups</option>
          {groups.map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as Category | typeof ALL)}
          className="h-10 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring text-foreground"
        >
          <option value={ALL}>All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{categoryConfig[c].label}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="No expenses found"
          description="Try adjusting your filters or add a new expense."
          action={{ label: "Add Expense", onClick: () => {} }}
        />
      ) : (
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-3">
          {filtered.map((e) => {
            const cat = categoryConfig[e.category];
            const group = groups.find((g) => g.id === e.groupId);
            const myShare = e.participants.find((p) => p.userId === "u1")?.amount;
            return (
              <motion.div key={e.id} variants={fadeUp}>
                <Link to={`/expenses/${e.id}`}>
                  <GlassCard hover padding="sm" className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cat.bg} ${cat.color}`}>
                      <Receipt className="w-4.5 h-4.5" strokeWidth={1.8} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium truncate">{e.title}</p>
                        <Badge variant="neutral" className="text-[10px] hidden sm:flex">{cat.label}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {group?.name} · Paid by {e.paidByName} · {formatDate(e.createdAt)}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-semibold numeric">{formatCurrency(e.amount)}</p>
                      {myShare !== undefined && (
                        <p className="text-xs text-muted-foreground">
                          your share: <span className="numeric">{formatCurrency(myShare)}</span>
                        </p>
                      )}
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}

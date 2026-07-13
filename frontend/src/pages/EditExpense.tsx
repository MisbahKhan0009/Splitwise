import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Receipt, Check } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { GroupIcon } from "@/components/ui/GroupIcon";
import { expenses, groups } from "@/data/dummy";
import { categoryConfig } from "@/lib/utils";
import type { Category, SplitType } from "@/types";

export function EditExpense() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const expense = expenses.find((e) => e.id === id);

  const [title, setTitle] = useState(expense?.title ?? "");
  const [amount, setAmount] = useState(String(expense?.amount ?? ""));
  const [category, setCategory] = useState<Category>(expense?.category ?? "food");
  const [splitType, setSplitType] = useState<SplitType>(expense?.splitType ?? "equal");
  const [submitted, setSubmitted] = useState(false);

  if (!expense) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-muted-foreground">Expense not found.</p>
        <Link to="/expenses">
          <Button variant="secondary" leftIcon={<ArrowLeft className="w-4 h-4" />}>Back</Button>
        </Link>
      </div>
    );
  }

  const group = groups.find((g) => g.id === expense.groupId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate(`/expenses/${id}`), 1200);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-64 gap-4"
      >
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
          <Check className="w-8 h-8 text-emerald-600" />
        </div>
        <h3 className="font-semibold text-lg">Expense Updated</h3>
        <p className="text-muted-foreground text-sm">Redirecting...</p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <Link to={`/expenses/${id}`}>
          <Button variant="ghost" size="icon"><ArrowLeft className="w-4 h-4" /></Button>
        </Link>
        <h2 className="text-xl font-semibold tracking-tight">Edit Expense</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <GlassCard>
          <div className="space-y-4">
            {/* Group (read-only) */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Group</label>
              <div className="h-11 px-4 rounded-xl bg-muted/40 border border-border/30 text-sm flex items-center gap-2 text-muted-foreground">
                {group && <GroupIcon icon={group.icon} className="w-4 h-4" />} {group?.name}
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                Description *
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Amount */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                Amount (USD) *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                <input
                  required
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full h-11 pl-8 pr-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring numeric"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Category</label>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(categoryConfig) as Category[]).map((c) => {
                  const cfg = categoryConfig[c];
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategory(c)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        category === c
                          ? `${cfg.bg} ${cfg.color} ring-2 ring-primary/30`
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {cfg.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Split type */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Split type</label>
              <div className="flex gap-2">
                {(["equal", "exact", "percentage"] as SplitType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSplitType(t)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-medium capitalize transition-all ${
                      splitType === t
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Participants summary */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                Participants
              </label>
              <div className="flex gap-2 flex-wrap">
                {expense.participants.map((p) => (
                  <div
                    key={p.userId}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-muted/60 text-xs font-medium text-muted-foreground"
                  >
                    <Avatar name={p.name} size="xs" />
                    {p.name.split(" ")[0]}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="flex gap-3">
          <Link to={`/expenses/${id}`} className="flex-1">
            <Button variant="secondary" className="w-full">Cancel</Button>
          </Link>
          <Button type="submit" className="flex-1" leftIcon={<Receipt className="w-4 h-4" />}>
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}

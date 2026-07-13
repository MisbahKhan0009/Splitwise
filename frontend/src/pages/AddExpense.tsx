import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Receipt, Check } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { groups, currentUser } from "@/data/dummy";
import { categoryConfig } from "@/lib/utils";
import { toast } from "@/components/ui/Toast";
import type { Category, SplitType } from "@/types";

export function AddExpense() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [groupId, setGroupId] = useState(groups[0].id);
  const [category, setCategory] = useState<Category>("food");
  const [splitType, setSplitType] = useState<SplitType>("equal");
  const [paidBy, setPaidBy] = useState(currentUser.id);
  const [submitted, setSubmitted] = useState(false);

  const selectedGroup = groups.find((g) => g.id === groupId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Expense added", `${title} — $${amount}`);
    setTimeout(() => navigate("/expenses"), 1200);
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
        <h3 className="font-semibold text-lg">Expense Added</h3>
        <p className="text-muted-foreground text-sm">Redirecting...</p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <Link to="/expenses">
          <Button variant="ghost" size="icon"><ArrowLeft className="w-4 h-4" /></Button>
        </Link>
        <h2 className="text-xl font-semibold tracking-tight">Add Expense</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <GlassCard>
          <div className="space-y-4">
            {/* Title */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                Description *
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Dinner at Nobu"
                className="w-full h-11 px-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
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
                  placeholder="0.00"
                  className="w-full h-11 pl-8 pr-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground numeric"
                />
              </div>
            </div>

            {/* Group */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Group *</label>
              <select
                value={groupId}
                onChange={(e) => setGroupId(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring text-foreground"
              >
                {groups.map((g) => (
                  <option key={g.id} value={g.id}>{g.name}</option>
                ))}
              </select>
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

            {/* Paid by */}
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Paid by</label>
              <div className="flex gap-2 flex-wrap">
                {selectedGroup?.members.map((m) => (
                  <button
                    key={m.userId}
                    type="button"
                    onClick={() => setPaidBy(m.userId)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      paidBy === m.userId
                        ? "bg-primary/10 text-primary ring-2 ring-primary/30"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    <Avatar name={m.name} src={m.avatar} size="xs" />
                    {m.name.split(" ")[0]}
                  </button>
                ))}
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
          </div>
        </GlassCard>

        <div className="flex gap-3">
          <Link to="/expenses" className="flex-1">
            <Button variant="secondary" className="w-full">Cancel</Button>
          </Link>
          <Button type="submit" className="flex-1" leftIcon={<Receipt className="w-4 h-4" />}>
            Add Expense
          </Button>
        </div>
      </form>
    </div>
  );
}

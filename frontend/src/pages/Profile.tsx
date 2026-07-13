import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Mail, User, Check } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { currentUser, groups, expenses } from "@/data/dummy";
import { formatDate, formatCurrency } from "@/lib/utils";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

export function Profile() {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [saved, setSaved] = useState(false);

  const totalSpent = expenses
    .filter((e) => e.paidBy === currentUser.id)
    .reduce((s, e) => s + e.amount, 0);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-2xl mx-auto space-y-6">
      <motion.div variants={fadeUp}>
        <h2 className="text-2xl font-semibold tracking-tight">Profile</h2>
        <p className="text-muted-foreground text-sm mt-0.5">Manage your personal information</p>
      </motion.div>

      {/* Avatar card */}
      <motion.div variants={fadeUp}>
        <GlassCard grain>
          <div className="flex items-center gap-5">
            <div className="relative">
              <Avatar name={currentUser.name} src={currentUser.avatar} size="xl" />
              <button
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-sm hover:bg-primary/90 transition-colors"
                aria-label="Change avatar"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>
            <div>
              <h3 className="text-lg font-semibold">{currentUser.name}</h3>
              <p className="text-sm text-muted-foreground">{currentUser.email}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Member since {formatDate(currentUser.joinedAt)}
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3">
        <GlassCard padding="sm" className="text-center">
          <p className="text-xl font-bold">{groups.length}</p>
          <p className="text-xs text-muted-foreground">Groups</p>
        </GlassCard>
        <GlassCard padding="sm" className="text-center">
          <p className="text-xl font-bold numeric">{formatCurrency(totalSpent, "USD", true)}</p>
          <p className="text-xs text-muted-foreground">Total Paid</p>
        </GlassCard>
        <GlassCard padding="sm" className="text-center">
          <p className="text-xl font-bold">{expenses.length}</p>
          <p className="text-xs text-muted-foreground">Expenses</p>
        </GlassCard>
      </motion.div>

      {/* Edit form */}
      <motion.div variants={fadeUp}>
        <GlassCard>
          <h4 className="font-semibold text-sm mb-5">Edit Profile</h4>
          <form onSubmit={save} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
            <Button
              type="submit"
              leftIcon={saved ? <Check className="w-4 h-4" /> : undefined}
              className={saved ? "bg-emerald-600 hover:bg-emerald-600" : ""}
            >
              {saved ? "Saved!" : "Save Changes"}
            </Button>
          </form>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}

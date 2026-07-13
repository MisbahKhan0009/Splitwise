import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wallet, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { toast } from "@/components/ui/Toast";
import { users, currentUser } from "@/data/dummy";
import { formatCurrency } from "@/lib/utils";

interface RecordSettlementDialogProps {
  open: boolean;
  onClose: () => void;
}

export function RecordSettlementDialog({ open, onClose }: RecordSettlementDialogProps) {
  const [toUserId, setToUserId] = useState(users[1].id);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const otherUsers = users.filter((u) => u.id !== currentUser.id);
  const toUser = users.find((u) => u.id === toUserId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(
        "Settlement recorded",
        `You paid ${toUser?.name} ${formatCurrency(Number(amount))}`
      );
      setAmount("");
      setNote("");
      onClose();
    }, 900);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="glass-card rounded-3xl p-6 w-full max-w-md shadow-2xl pointer-events-auto">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center">
                    <Wallet className="w-4.5 h-4.5 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-base">Record Settlement</h3>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* From → To summary */}
                {amount && toUser && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-sm"
                  >
                    <Avatar name={currentUser.name} src={currentUser.avatar} size="xs" />
                    <span className="font-medium text-emerald-700">{currentUser.name.split(" ")[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-500" />
                    <Avatar name={toUser.name} src={toUser.avatar} size="xs" />
                    <span className="font-medium text-emerald-700">{toUser.name.split(" ")[0]}</span>
                    <span className="ml-auto font-bold text-emerald-700 numeric">
                      {formatCurrency(Number(amount))}
                    </span>
                  </motion.div>
                )}

                {/* Pay to */}
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-2">
                    Paying
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {otherUsers.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setToUserId(u.id)}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all text-left ${
                          toUserId === u.id
                            ? "border-primary bg-primary/8"
                            : "border-border/50 hover:border-border bg-muted/40"
                        }`}
                      >
                        <Avatar name={u.name} src={u.avatar} size="xs" />
                        <span className="text-sm font-medium truncate">{u.name.split(" ")[0]}</span>
                        {toUserId === u.id && (
                          <Check className="w-3.5 h-3.5 text-primary ml-auto flex-shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount */}
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                    Amount *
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
                      className="w-full h-11 pl-8 pr-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring numeric placeholder:text-muted-foreground"
                    />
                  </div>
                </div>

                {/* Note */}
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                    Note <span className="text-muted-foreground/60">(optional)</span>
                  </label>
                  <input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g. For last week's dinner"
                    className="w-full h-11 px-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
                  />
                </div>

                <div className="flex gap-3 pt-1">
                  <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                    Cancel
                  </Button>
                  <Button type="submit" loading={loading} leftIcon={<Check className="w-4 h-4" />} className="flex-1">
                    Record
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

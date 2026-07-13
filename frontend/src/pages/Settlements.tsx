import { motion } from "framer-motion";
import { Wallet, CheckCircle, Plus } from "lucide-react";
import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { RecordSettlementDialog } from "@/features/settlements/RecordSettlementDialog";
import { settlements as allSettlements, groups, currentUser } from "@/data/dummy";
import { formatCurrency, formatDateTime } from "@/lib/utils";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

// Simple debts summary
const debts = [
  { name: "Jamie Chen", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Jamie", amount: -80.25, group: "Tokyo Trip" },
  { name: "Taylor Kim", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Taylor", amount: 22.5, group: "Apartment 4B" },
  { name: "Jordan Lee", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Jordan", amount: 25.0, group: "Apartment 4B" },
];

export function Settlements() {
  const settlements_list = allSettlements;
  const [recordOpen, setRecordOpen] = useState(false);

  return (
    <>
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Settlements</h2>
          <p className="text-muted-foreground text-sm mt-0.5">Track payments between members</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setRecordOpen(true)}>
          Record Settlement
        </Button>
      </div>

      {/* Balances summary */}
      <GlassCard grain>
        <h3 className="font-semibold text-sm mb-4">Outstanding Balances</h3>
        <div className="space-y-3">
          {debts.map((d) => (
            <div key={d.name} className="flex items-center gap-3">
              <Avatar name={d.name} src={d.avatar} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{d.name}</p>
                <p className="text-xs text-muted-foreground">{d.group}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-sm font-semibold numeric ${d.amount > 0 ? "text-emerald-600" : "text-rose-500"}`}>
                  {d.amount > 0 ? "+" : ""}{formatCurrency(d.amount)}
                </span>
                {d.amount < 0 && (
                  <Button size="sm" variant="secondary">Settle</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* History */}
      <div className="space-y-3">
        <h3 className="font-semibold text-[15px]">Settlement History</h3>
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-3">
          {settlements_list.length === 0 ? (
            <EmptyState
              icon={Wallet}
              title="No settlements yet"
              description="Settlements will appear here once you record them."
            />
          ) : (
            settlements_list.map((s) => {
              const group = groups.find((g) => g.id === s.groupId);
              const isReceived = s.toUserId === currentUser.id;
              return (
                <motion.div key={s.id} variants={fadeUp}>
                  <GlassCard padding="sm" className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4.5 h-4.5 text-emerald-600" strokeWidth={1.8} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">
                        {isReceived
                          ? `${s.fromUserName} paid you`
                          : `You paid ${s.toUserName}`}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {group?.name} · {formatDateTime(s.settledAt)}
                        {s.note ? ` · "${s.note}"` : ""}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className={`text-sm font-semibold numeric ${isReceived ? "text-emerald-600" : "text-rose-500"}`}>
                        {isReceived ? "+" : "-"}{formatCurrency(s.amount)}
                      </p>
                      <Badge variant={isReceived ? "success" : "danger"} className="text-[10px]">
                        {isReceived ? "received" : "sent"}
                      </Badge>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })
          )}
        </motion.div>
      </div>
    </div>
    <RecordSettlementDialog open={recordOpen} onClose={() => setRecordOpen(false)} />
    </>
  );
}

import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Receipt, Edit2, Trash2, CheckCircle, XCircle } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { expenses, groups } from "@/data/dummy";
import { formatCurrency, formatDateTime, categoryConfig } from "@/lib/utils";

export function ExpenseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const expense = expenses.find((e) => e.id === id);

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

  const cat = categoryConfig[expense.category];
  const group = groups.find((g) => g.id === expense.groupId);

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <Link to="/expenses">
          <Button variant="ghost" size="icon"><ArrowLeft className="w-4 h-4" /></Button>
        </Link>
        <h2 className="text-xl font-semibold tracking-tight flex-1 truncate">{expense.title}</h2>
        <Button variant="ghost" size="icon" aria-label="Edit" onClick={() => navigate(`/expenses/${id}/edit`)}>
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Delete" className="text-rose-500 hover:text-rose-600"><Trash2 className="w-4 h-4" /></Button>
      </div>

      {/* Main card */}
      <GlassCard grain>
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${cat.bg} ${cat.color}`}>
            <Receipt className="w-6 h-6" strokeWidth={1.8} />
          </div>
          <div>
            <h3 className="text-2xl font-bold numeric">{formatCurrency(expense.amount, expense.currency)}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="neutral">{cat.label}</Badge>
              {group && <Badge variant="info">{group.name}</Badge>}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Paid by</p>
            <p className="font-medium">{expense.paidByName}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Split type</p>
            <p className="font-medium capitalize">{expense.splitType}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Date</p>
            <p className="font-medium">{formatDateTime(expense.createdAt)}</p>
          </div>
          {expense.description && (
            <div>
              <p className="text-xs text-muted-foreground mb-1">Note</p>
              <p className="font-medium">{expense.description}</p>
            </div>
          )}
        </div>
      </GlassCard>

      {/* Participants */}
      <GlassCard>
        <h4 className="font-semibold text-sm mb-4">Split Details</h4>
        <div className="space-y-3">
          {expense.participants.map((p) => (
            <div key={p.userId} className="flex items-center gap-3">
              <Avatar name={p.name} size="sm" />
              <div className="flex-1">
                <p className="text-sm font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">
                  {((p.amount / expense.amount) * 100).toFixed(0)}% of total
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold numeric">{formatCurrency(p.amount)}</span>
                {p.paid ? (
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400" />
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Total</span>
          <span className="font-bold numeric">{formatCurrency(expense.amount)}</span>
        </div>
      </GlassCard>
    </div>
  );
}

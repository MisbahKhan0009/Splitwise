import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow, parseISO } from "date-fns";
import type { Category } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  amount: number,
  currency = "USD",
  compact = false
): string {
  if (compact && Math.abs(amount) >= 1000) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(amount);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), "MMM d, yyyy");
}

export function formatDateShort(dateStr: string): string {
  return format(parseISO(dateStr), "MMM d");
}

export function formatTime(dateStr: string): string {
  return format(parseISO(dateStr), "h:mm a");
}

export function formatRelative(dateStr: string): string {
  return formatDistanceToNow(parseISO(dateStr), { addSuffix: true });
}

export function formatDateTime(dateStr: string): string {
  return format(parseISO(dateStr), "MMM d, yyyy · h:mm a");
}

export const categoryConfig: Record<
  Category,
  { label: string; color: string; bg: string }
> = {
  food: { label: "Food & Drink", color: "text-orange-600", bg: "bg-orange-50 dark:bg-orange-950/30" },
  transport: { label: "Transport", color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-950/30" },
  accommodation: { label: "Accommodation", color: "text-purple-600", bg: "bg-purple-50 dark:bg-purple-950/30" },
  entertainment: { label: "Entertainment", color: "text-pink-600", bg: "bg-pink-50 dark:bg-pink-950/30" },
  utilities: { label: "Utilities", color: "text-yellow-600", bg: "bg-yellow-50 dark:bg-yellow-950/30" },
  shopping: { label: "Shopping", color: "text-green-600", bg: "bg-green-50 dark:bg-green-950/30" },
  health: { label: "Health", color: "text-red-600", bg: "bg-red-50 dark:bg-red-950/30" },
  travel: { label: "Travel", color: "text-cyan-600", bg: "bg-cyan-50 dark:bg-cyan-950/30" },
  other: { label: "Other", color: "text-slate-600", bg: "bg-slate-50 dark:bg-slate-950/30" },
};

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function getBalanceColor(amount: number): string {
  if (amount > 0) return "text-credit";
  if (amount < 0) return "text-debt";
  return "text-muted-foreground";
}

export function getBalanceLabel(amount: number): string {
  if (amount > 0) return `you are owed ${formatCurrency(Math.abs(amount))}`;
  if (amount < 0) return `you owe ${formatCurrency(Math.abs(amount))}`;
  return "all settled up";
}

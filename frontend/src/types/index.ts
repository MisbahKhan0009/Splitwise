// ─── User ────────────────────────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  joinedAt: string;
}

// ─── Group ───────────────────────────────────────────────────────────────────
export interface Group {
  id: string;
  name: string;
  description?: string;
  icon: string;
  coverUrl?: string;
  themeColor?: string;
  createdAt: string;
  createdBy: string;
  members: GroupMember[];
  totalExpenses: number;
  totalAmount: number;
  myBalance: number;
}

export interface GroupMember {
  userId: string;
  name: string;
  email: string;
  avatar?: string;
  role: "admin" | "member" | "moderator";
  joinedAt: string;
  balance: number;
  isOnline?: boolean;
  lastSeen?: string;
}

// ─── Expense ─────────────────────────────────────────────────────────────────
export type SplitType = "equal" | "exact" | "percentage";

export interface ExpenseParticipant {
  userId: string;
  name: string;
  avatar?: string;
  amount: number;
  paid: boolean;
}

export interface Expense {
  id: string;
  groupId: string;
  title: string;
  description?: string;
  amount: number;
  currency: string;
  category: Category;
  paidBy: string;
  paidByName: string;
  splitType: SplitType;
  participants: ExpenseParticipant[];
  createdAt: string;
  updatedAt: string;
  receiptUrl?: string;
}

// ─── Category ────────────────────────────────────────────────────────────────
export type Category =
  | "food"
  | "transport"
  | "accommodation"
  | "entertainment"
  | "utilities"
  | "shopping"
  | "health"
  | "travel"
  | "other";

// ─── Settlement ───────────────────────────────────────────────────────────────
export interface Settlement {
  id: string;
  groupId: string;
  fromUserId: string;
  fromUserName: string;
  toUserId: string;
  toUserName: string;
  amount: number;
  currency: string;
  note?: string;
  settledAt: string;
}

// ─── Balance ─────────────────────────────────────────────────────────────────
export interface Balance {
  userId: string;
  name: string;
  avatar?: string;
  amount: number; // positive = owed to you, negative = you owe them
}

export interface Debt {
  fromUserId: string;
  fromUserName: string;
  toUserId: string;
  toUserName: string;
  amount: number;
}

// ─── Message ─────────────────────────────────────────────────────────────────
export type MessageType = "text" | "system";

export interface Message {
  id: string;
  groupId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  type: MessageType;
  content: string;
  createdAt: string;
}

// ─── Notification ────────────────────────────────────────────────────────────
export type NotificationType =
  | "expense_added"
  | "member_joined"
  | "settlement"
  | "invitation"
  | "message";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  groupId?: string;
  groupName?: string;
  actorName?: string;
  actorAvatar?: string;
}

// ─── Analytics ───────────────────────────────────────────────────────────────
export interface MonthlySpend {
  month: string;
  amount: number;
}

export interface CategorySpend {
  category: Category;
  amount: number;
  percentage: number;
}

export interface Analytics {
  totalSpent: number;
  totalOwed: number;
  totalOwedToYou: number;
  monthlySpend: MonthlySpend[];
  categoryBreakdown: CategorySpend[];
}

// ─── Activity ────────────────────────────────────────────────────────────────
export type ActivityType =
  | "expense_created"
  | "expense_updated"
  | "expense_deleted"
  | "settlement_created"
  | "member_joined"
  | "member_left"
  | "group_created";

export interface Activity {
  id: string;
  type: ActivityType;
  groupId: string;
  groupName: string;
  actorName: string;
  actorAvatar?: string;
  description: string;
  createdAt: string;
  meta?: Record<string, string | number>;
}

// ─── Theme ───────────────────────────────────────────────────────────────────
export type Theme = "crystal" | "obsidian" | "mist" | "aurora" | "slate" | "arctic";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/store/ThemeContext";
import { AppShell } from "@/layouts/AppShell";
import { Toaster } from "@/components/ui/Toast";

// Public pages
import { Landing } from "@/pages/Landing";
import { Login } from "@/pages/Login";
import { Register } from "@/pages/Register";
import { NotFound } from "@/pages/NotFound";

// Authenticated pages
import { Dashboard } from "@/pages/Dashboard";
import { Groups } from "@/pages/Groups";
import { GroupDetail } from "@/pages/GroupDetail";
import { Expenses } from "@/pages/Expenses";
import { ExpenseDetail } from "@/pages/ExpenseDetail";
import { AddExpense } from "@/pages/AddExpense";
import { EditExpense } from "@/pages/EditExpense";
import { Settlements } from "@/pages/Settlements";
import { Analytics } from "@/pages/Analytics";
import { Activity } from "@/pages/Activity";
import { Notifications } from "@/pages/Notifications";
import { Profile } from "@/pages/Profile";
import { Settings } from "@/pages/Settings";
import { About } from "@/pages/About";
import { ForgotPassword } from "@/pages/ForgotPassword";
import { ResetPassword } from "@/pages/ResetPassword";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* App shell — authenticated layout */}
            <Route element={<AppShell />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/groups" element={<Groups />} />
              <Route path="/groups/:id" element={<GroupDetail />} />
              <Route path="/expenses" element={<Expenses />} />
              <Route path="/expenses/new" element={<AddExpense />} />
              <Route path="/expenses/:id/edit" element={<EditExpense />} />
              <Route path="/expenses/:id" element={<ExpenseDetail />} />
              <Route path="/settlements" element={<Settlements />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/activity" element={<Activity />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/about" element={<About />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Toaster />
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

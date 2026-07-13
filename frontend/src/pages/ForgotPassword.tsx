import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AuthLayout } from "@/layouts/AuthLayout";

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1000);
  };

  return (
    <AuthLayout
      headline="Locked out? We'll get you back in."
      subline="Reset links expire in 24 hours. Check spam if it doesn't arrive within a few minutes."
    >
      <div className="surface-elevated rounded-xl p-8">
        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-2"
          >
            <div className="w-14 h-14 rounded-full bg-credit/10 flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7 text-credit" />
            </div>
            <h2 className="font-display text-xl font-semibold tracking-tight mb-2">Check your inbox</h2>
            <p className="text-sm text-muted-foreground mb-6">
              We sent a reset link to <strong className="text-foreground">{email}</strong>
            </p>
            <Link to="/login" className="text-sm text-primary hover:underline">
              Back to sign in
            </Link>
          </motion.div>
        ) : (
          <>
            <h2 className="font-display text-2xl font-semibold tracking-tight mb-1">Reset password</h2>
            <p className="text-muted-foreground text-sm mb-7">
              Enter the email on your account and we'll send a reset link.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="input-field pl-10"
                  />
                </div>
              </div>
              <Button type="submit" loading={loading} className="w-full">
                Send reset link
              </Button>
            </form>
            <div className="mt-6 text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to sign in
              </Link>
            </div>
          </>
        )}
      </div>
    </AuthLayout>
  );
}

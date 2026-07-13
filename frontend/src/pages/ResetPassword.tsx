import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AuthLayout } from "@/layouts/AuthLayout";

export function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      setTimeout(() => navigate("/login"), 1500);
    }, 1000);
  };

  return (
    <AuthLayout
      headline="Choose a new password."
      subline="Use at least 8 characters. Mix letters and numbers if you can."
    >
      <div className="surface-elevated rounded-xl p-8">
        {done ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-2"
          >
            <div className="w-14 h-14 rounded-full bg-credit/10 flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7 text-credit" />
            </div>
            <h2 className="font-display text-xl font-semibold tracking-tight mb-2">Password updated</h2>
            <p className="text-sm text-muted-foreground">Redirecting you to sign in...</p>
          </motion.div>
        ) : (
          <>
            <h2 className="font-display text-2xl font-semibold tracking-tight mb-1">New password</h2>
            <p className="text-muted-foreground text-sm mb-7">
              Enter and confirm your new password below.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                  New password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type={showPw ? "text" : "password"}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="input-field pl-10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label="Toggle password visibility"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                  Confirm password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type={showPw ? "text" : "password"}
                    required
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Re-enter password"
                    className={`input-field pl-10 ${
                      confirm && password !== confirm ? "border-debt focus:ring-debt/15 focus:border-debt" : ""
                    }`}
                  />
                </div>
                {confirm && password !== confirm && (
                  <p className="text-xs text-debt mt-1">Passwords do not match</p>
                )}
              </div>
              <Button
                type="submit"
                loading={loading}
                disabled={password !== confirm || !password}
                className="w-full"
              >
                Update password
              </Button>
            </form>
            <div className="mt-6 text-center">
              <Link to="/login" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                Back to sign in
              </Link>
            </div>
          </>
        )}
      </div>
    </AuthLayout>
  );
}

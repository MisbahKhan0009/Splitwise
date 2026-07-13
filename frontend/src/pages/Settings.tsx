import { motion } from "framer-motion";
import { Check, Palette, Bell, Shield, Globe, Moon } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { useTheme } from "@/store/ThemeContext";
import { THEMES } from "@/store/theme";
import { toast } from "@/components/ui/Toast";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

const ThemeGradient: Record<string, string> = {
  crystal: "from-slate-100 via-teal-50 to-emerald-100",
  obsidian: "from-gray-900 via-slate-900 to-teal-950",
  mist: "from-sky-50 via-cyan-50 to-sky-100",
  aurora: "from-violet-50 via-purple-50 to-fuchsia-100",
  slate: "from-slate-700 via-slate-600 to-slate-700",
  arctic: "from-cyan-50 via-blue-50 to-sky-100",
};

export function Settings() {
  const { theme, setTheme } = useTheme();

  const handleThemeChange = (id: typeof theme) => {
    setTheme(id);
    toast.success("Theme changed", `Switched to ${THEMES.find((t) => t.id === id)?.label}`);
  };

  const handleSaveNotifications = () => {
    toast.success("Preferences saved", "Notification settings updated.");
  };

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-2xl mx-auto space-y-6">
      <motion.div variants={fadeUp}>
        <h2 className="text-2xl font-semibold tracking-tight">Settings</h2>
        <p className="text-muted-foreground text-sm mt-0.5">Customize your SplitWise+ experience</p>
      </motion.div>

      {/* Theme */}
      <motion.div variants={fadeUp}>
        <GlassCard>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              <Palette className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Theme</h4>
              <p className="text-xs text-muted-foreground">Color palette and surfaces</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => handleThemeChange(t.id)}
                className={`relative p-3 rounded-xl border-2 text-left transition-all ${
                  theme === t.id
                    ? "border-primary"
                    : "border-border/50 hover:border-border"
                }`}
              >
                <div
                  className={`h-10 rounded-lg bg-gradient-to-br mb-2 ${
                    ThemeGradient[t.id] ?? "from-muted to-muted"
                  }`}
                />
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-semibold">{t.label}</p>
                  {t.dark && (
                    <Moon className="w-2.5 h-2.5 text-muted-foreground" />
                  )}
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5 leading-tight">{t.description}</p>
                {theme === t.id && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Notifications */}
      <motion.div variants={fadeUp}>
        <GlassCard>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              <Bell className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Notifications</h4>
              <p className="text-xs text-muted-foreground">Control what you receive</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { label: "New expenses", desc: "When a member adds an expense" },
              { label: "Settlements", desc: "When someone pays you back" },
              { label: "Group invitations", desc: "When you receive an invite" },
              { label: "Chat messages", desc: "When you receive a message" },
            ].map((item) => (
              <label key={item.label} className="flex items-center justify-between cursor-pointer">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  onChange={handleSaveNotifications}
                  className="w-4 h-4 rounded accent-primary cursor-pointer"
                  aria-label={`Toggle ${item.label} notifications`}
                />
              </label>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Currency */}
      <motion.div variants={fadeUp}>
        <GlassCard>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              <Globe className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Currency & Region</h4>
              <p className="text-xs text-muted-foreground">Set your preferred currency</p>
            </div>
          </div>
          <select
            defaultValue="USD"
            onChange={() => toast.info("Currency updated")}
            className="w-full h-11 px-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring text-foreground"
          >
            <option value="USD">USD — US Dollar</option>
            <option value="EUR">EUR — Euro</option>
            <option value="GBP">GBP — British Pound</option>
            <option value="JPY">JPY — Japanese Yen</option>
            <option value="CAD">CAD — Canadian Dollar</option>
            <option value="AUD">AUD — Australian Dollar</option>
          </select>
        </GlassCard>
      </motion.div>

      {/* Security */}
      <motion.div variants={fadeUp}>
        <GlassCard>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              <Shield className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Security</h4>
              <p className="text-xs text-muted-foreground">Manage your account security</p>
            </div>
          </div>
          <div className="space-y-2">
            <button
              onClick={() => toast.info("Coming soon", "Password change will be available in the full version.")}
              className="w-full text-left px-4 py-3 rounded-xl bg-muted/60 hover:bg-muted transition-colors text-sm font-medium"
            >
              Change password
            </button>
            <button
              onClick={() => toast.info("Coming soon", "2FA will be available in the full version.")}
              className="w-full text-left px-4 py-3 rounded-xl bg-muted/60 hover:bg-muted transition-colors text-sm font-medium flex items-center justify-between"
            >
              <span>Enable two-factor authentication</span>
              <Badge variant="info">Recommended</Badge>
            </button>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}

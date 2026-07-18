import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check, Palette, Bell, Shield, Globe, Moon, User,
  Lock, Eye, EyeOff, Trash2, LogOut, Monitor,
  Smartphone, Keyboard, Database, Download,
  Info, ChevronRight, Camera,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { useTheme } from "@/store/ThemeContext";
import { THEMES } from "@/store/theme";
import { toast } from "@/components/ui/Toast";
import { currentUser } from "@/data/dummy";
import { formatDate } from "@/lib/utils";

type SettingsTab = "general" | "appearance" | "notifications" | "security" | "data";

const SETTINGS_TABS: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
  { id: "general", label: "General", icon: User },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "data", label: "Data & Storage", icon: Database },
];

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

const ThemeGradient: Record<string, string> = {
  crystal: "from-slate-50 via-blue-50 to-indigo-100",
  obsidian: "from-gray-900 via-slate-800 to-indigo-950",
  mist: "from-sky-50 via-cyan-50 to-sky-100",
  aurora: "from-violet-50 via-purple-50 to-fuchsia-100",
  slate: "from-slate-700 via-slate-600 to-slate-800",
  arctic: "from-cyan-50 via-blue-50 to-sky-100",
};

export function Settings() {
  const [tab, setTab] = useState<SettingsTab>("general");

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">Settings</h2>
        <p className="text-muted-foreground text-sm mt-0.5">Manage your account and preferences</p>
      </div>

      <div className="flex gap-6">
        {/* Settings sidebar */}
        <nav className="w-48 flex-shrink-0 space-y-0.5">
          {SETTINGS_TABS.map((t) => {
            const isActive = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all text-left ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/60"
                }`}
              >
                <t.icon className="w-4 h-4" strokeWidth={isActive ? 2.2 : 1.6} />
                {t.label}
              </button>
            );
          })}
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <motion.div
            key={tab}
            variants={stagger}
            initial="hidden"
            animate="show"
            className="space-y-5"
          >
            {tab === "general" && <GeneralTab />}
            {tab === "appearance" && <AppearanceTab />}
            {tab === "notifications" && <NotificationsTab />}
            {tab === "security" && <SecurityTab />}
            {tab === "data" && <DataTab />}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ─── General ──────────────────────────────────────────────────────────────────

function GeneralTab() {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [currency, setCurrency] = useState("USD");
  const [language, setLanguage] = useState("en");

  return (
    <>
      {/* Profile card */}
      <motion.div variants={fadeUp}>
        <GlassCard>
          <div className="flex items-center gap-5">
            <div className="relative">
              <Avatar name={currentUser.name} src={currentUser.avatar} size="xl" />
              <button
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:bg-primary/90 transition-colors"
                aria-label="Change avatar"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>
            <div>
              <h3 className="text-base font-semibold">{currentUser.name}</h3>
              <p className="text-sm text-muted-foreground">{currentUser.email}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Member since {formatDate(currentUser.joinedAt)}
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Account details */}
      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={User} title="Account Details" />
          <div className="space-y-4 mt-4">
            <Field label="Full name" value={name} onChange={setName} />
            <Field label="Email address" value={email} onChange={setEmail} type="email" />
            <div className="flex gap-3 pt-1">
              <Button
                size="sm"
                onClick={() => toast.success("Profile updated")}
              >
                Save changes
              </Button>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Preferences */}
      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Globe} title="Preferences" />
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Currency</label>
              <select
                value={currency}
                onChange={(e) => { setCurrency(e.target.value); toast.info("Currency updated"); }}
                className="w-full h-10 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring text-foreground"
              >
                <option value="USD">USD — US Dollar</option>
                <option value="EUR">EUR — Euro</option>
                <option value="GBP">GBP — British Pound</option>
                <option value="JPY">JPY — Japanese Yen</option>
                <option value="CAD">CAD — Canadian Dollar</option>
                <option value="AUD">AUD — Australian Dollar</option>
                <option value="INR">INR — Indian Rupee</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Language</label>
              <select
                value={language}
                onChange={(e) => { setLanguage(e.target.value); toast.info("Language updated"); }}
                className="w-full h-10 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring text-foreground"
              >
                <option value="en">English</option>
                <option value="ja">Japanese</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
              </select>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Danger */}
      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Trash2} title="Danger Zone" className="text-rose-400" />
          <div className="mt-4 space-y-2">
            <button
              onClick={() => toast.warning("This action is irreversible")}
              className="w-full text-left flex items-center justify-between px-4 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/15 text-rose-400 text-sm font-medium transition-colors"
            >
              <span>Delete account</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              className="w-full text-left flex items-center justify-between px-4 py-3 rounded-xl bg-muted/60 hover:bg-muted text-foreground text-sm font-medium transition-colors"
            >
              <span className="flex items-center gap-2"><LogOut className="w-4 h-4" /> Sign out</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </GlassCard>
      </motion.div>
    </>
  );
}

// ─── Appearance ───────────────────────────────────────────────────────────────

function AppearanceTab() {
  const { theme, setTheme } = useTheme();

  const handleThemeChange = (id: typeof theme) => {
    setTheme(id);
    toast.success("Theme changed", `Switched to ${THEMES.find((t) => t.id === id)?.label}`);
  };

  return (
    <>
      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Palette} title="App Theme" />
          <p className="text-xs text-muted-foreground mt-1 mb-4">
            Material-inspired visual surfaces. Themes change colors, blur intensity, and surface tinting.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => handleThemeChange(t.id)}
                className={`relative p-3 rounded-xl border-2 text-left transition-all ${
                  theme === t.id
                    ? "border-primary shadow-sm"
                    : "border-border/50 hover:border-border"
                }`}
              >
                <div
                  className={`h-12 rounded-lg bg-gradient-to-br mb-2 ${
                    ThemeGradient[t.id] ?? "from-muted to-muted"
                  }`}
                />
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-semibold">{t.label}</p>
                  {t.dark && <Moon className="w-2.5 h-2.5 text-muted-foreground" />}
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5">{t.description}</p>
                {theme === t.id && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center shadow-sm">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Monitor} title="Display" />
          <div className="space-y-4 mt-4">
            <ToggleRow label="Compact mode" desc="Reduce spacing and card sizes" defaultChecked={false} />
            <ToggleRow label="Animations" desc="Enable smooth transitions and motion" defaultChecked={true} />
            <ToggleRow label="Blur effects" desc="Glassmorphism backdrop blur (may affect performance)" defaultChecked={true} />
            <ToggleRow label="Grain texture" desc="Subtle noise texture on featured cards" defaultChecked={true} />
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Keyboard} title="Accessibility" />
          <div className="space-y-4 mt-4">
            <ToggleRow label="Reduced motion" desc="Minimize animations for accessibility" defaultChecked={false} />
            <ToggleRow label="High contrast" desc="Increase text and border contrast" defaultChecked={false} />
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Font size</label>
              <select
                defaultValue="default"
                className="w-full h-10 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring text-foreground"
              >
                <option value="small">Small (14px)</option>
                <option value="default">Default (15px)</option>
                <option value="large">Large (16px)</option>
                <option value="xl">Extra Large (18px)</option>
              </select>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </>
  );
}

// ─── Notifications ────────────────────────────────────────────────────────────

function NotificationsTab() {
  return (
    <>
      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Bell} title="Push Notifications" />
          <div className="space-y-4 mt-4">
            <ToggleRow label="New expenses" desc="When a member adds an expense to your group" defaultChecked={true} />
            <ToggleRow label="Settlements" desc="When someone settles a payment with you" defaultChecked={true} />
            <ToggleRow label="Group invitations" desc="When you receive a group invite" defaultChecked={true} />
            <ToggleRow label="Chat messages" desc="New messages in group chats" defaultChecked={true} />
            <ToggleRow label="Member activity" desc="When members join or leave groups" defaultChecked={false} />
            <ToggleRow label="Weekly summary" desc="Spending summary every Monday" defaultChecked={true} />
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Smartphone} title="Notification Delivery" />
          <div className="space-y-4 mt-4">
            <ToggleRow label="In-app notifications" desc="Show notifications inside SplitWise+" defaultChecked={true} />
            <ToggleRow label="Email notifications" desc="Send important updates to your email" defaultChecked={false} />
            <ToggleRow label="Sound" desc="Play sound for new notifications" defaultChecked={true} />
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Quiet hours</label>
              <div className="flex items-center gap-3">
                <input
                  type="time"
                  defaultValue="22:00"
                  className="h-10 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring text-foreground"
                />
                <span className="text-xs text-muted-foreground">to</span>
                <input
                  type="time"
                  defaultValue="08:00"
                  className="h-10 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring text-foreground"
                />
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </>
  );
}

// ─── Security ─────────────────────────────────────────────────────────────────

function SecurityTab() {
  const [showPw, setShowPw] = useState(false);

  return (
    <>
      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Lock} title="Password" />
          <div className="space-y-4 mt-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Current password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  placeholder="Enter current password"
                  className="w-full h-10 px-3 pr-10 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">New password</label>
              <input
                type="password"
                placeholder="Min 8 characters"
                className="w-full h-10 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground block mb-1.5">Confirm new password</label>
              <input
                type="password"
                placeholder="Re-enter new password"
                className="w-full h-10 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
              />
            </div>
            <Button size="sm" onClick={() => toast.success("Password updated")}>
              Update password
            </Button>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Shield} title="Two-Factor Authentication" />
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">2FA Status</p>
                <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Badge variant="warning">Not enabled</Badge>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => toast.info("Coming soon", "2FA setup will be available in the full version.")}
            >
              Enable 2FA
            </Button>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Monitor} title="Active Sessions" />
          <div className="mt-4 space-y-3">
            {[
              { device: "Chrome on Windows", location: "Karachi, PK", current: true, time: "Now" },
              { device: "Safari on iPhone", location: "Karachi, PK", current: false, time: "2 hours ago" },
              { device: "Firefox on MacOS", location: "Tokyo, JP", current: false, time: "3 days ago" },
            ].map((s) => (
              <div key={s.device} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <Monitor className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium flex items-center gap-2">
                      {s.device}
                      {s.current && <Badge variant="success" className="text-[9px]">Current</Badge>}
                    </p>
                    <p className="text-xs text-muted-foreground">{s.location} · {s.time}</p>
                  </div>
                </div>
                {!s.current && (
                  <button className="text-xs text-rose-400 hover:text-rose-300 font-medium transition-colors">
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

function DataTab() {
  return (
    <>
      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Database} title="Storage" />
          <div className="mt-4 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-muted-foreground">Used storage</span>
                <span className="font-semibold numeric">24.8 MB / 100 MB</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-primary w-1/4" />
              </div>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Cached images</span>
              <span className="numeric">12.3 MB</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Chat history</span>
              <span className="numeric">8.2 MB</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Receipts & attachments</span>
              <span className="numeric">4.3 MB</span>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => toast.success("Cache cleared", "Freed 12.3 MB")}
            >
              Clear cache
            </Button>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Download} title="Export Data" />
          <div className="mt-4 space-y-3">
            <p className="text-xs text-muted-foreground">
              Download a copy of your expenses, groups, and settlements in CSV or JSON format.
            </p>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => toast.info("Generating CSV...")}>
                Export as CSV
              </Button>
              <Button size="sm" variant="secondary" onClick={() => toast.info("Generating JSON...")}>
                Export as JSON
              </Button>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={fadeUp}>
        <GlassCard>
          <SectionHeader icon={Info} title="About" />
          <div className="mt-4 space-y-2 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>Version</span>
              <span className="font-mono">0.1.0-preview</span>
            </div>
            <div className="flex justify-between">
              <span>Build</span>
              <span className="font-mono">2025.07.18</span>
            </div>
            <div className="flex justify-between">
              <span>Framework</span>
              <span>React 18 + TypeScript</span>
            </div>
            <div className="flex justify-between">
              <span>UI</span>
              <span>Tailwind CSS + Framer Motion</span>
            </div>
            <div className="pt-2 border-t border-border/30">
              <p className="text-muted-foreground/60">
                SplitWise+ is a premium expense-sharing platform demonstrating modern frontend craft, real-time collaboration, and scalable architecture.
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </>
  );
}

// ─── Shared Components ────────────────────────────────────────────────────────

function SectionHeader({ icon: Icon, title, className }: { icon: React.ElementType; title: string; className?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
        <Icon className={`w-3.5 h-3.5 ${className ?? "text-muted-foreground"}`} />
      </div>
      <h4 className={`font-semibold text-sm ${className ?? ""}`}>{title}</h4>
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground block mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-10 px-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}

function ToggleRow({ label, desc, defaultChecked }: { label: string; desc: string; defaultChecked: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => setChecked((v) => !v)}
        className={`relative w-10 h-[22px] rounded-full transition-colors flex-shrink-0 ${
          checked ? "bg-primary" : "bg-muted"
        }`}
      >
        <span
          className={`absolute top-[3px] left-[3px] w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
            checked ? "translate-x-[18px]" : ""
          }`}
        />
      </button>
    </label>
  );
}

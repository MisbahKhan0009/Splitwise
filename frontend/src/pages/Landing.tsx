import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Users,
  Receipt,
  BarChart3,
  MessageSquare,
  Zap,
  Shield,
  SplitSquareHorizontal,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { GroupIcon } from "@/components/ui/GroupIcon";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const features = [
  {
    icon: Receipt,
    title: "Split any way",
    desc: "Equal shares, exact amounts, or percentages — the math stays correct.",
  },
  {
    icon: BarChart3,
    title: "See where it goes",
    desc: "Category breakdowns and monthly trends across every group you're in.",
  },
  {
    icon: MessageSquare,
    title: "Talk in context",
    desc: "Group chat tied to expenses so nobody asks \"wait, what was that for?\"",
  },
  {
    icon: Zap,
    title: "Stays in sync",
    desc: "Add an expense on your phone, everyone sees it immediately.",
  },
  {
    icon: Users,
    title: "Many groups, one place",
    desc: "Trips, roommates, dinner clubs — each with its own running tab.",
  },
  {
    icon: Shield,
    title: "Your data stays yours",
    desc: "Encrypted, private, never sold. Just balances between friends.",
  },
];

export function Landing() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 h-16 surface border-b border-border flex items-center justify-between px-6 md:px-10">
        <Link to="/">
          <BrandLogo size="sm" />
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero — asymmetric split */}
      <section className="pt-28 pb-20 px-6 md:px-10 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            className="space-y-7"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
            >
              Shared expenses, settled
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-display text-[2.75rem] md:text-[3.5rem] lg:text-[4rem] font-semibold leading-[1.05] tracking-tight text-balance"
            >
              The tab everyone
              <br />
              can <span className="text-primary">trust.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg text-muted-foreground max-w-md leading-relaxed"
            >
              Track who paid what, split fairly, and settle up without the awkward
              spreadsheet or the group chat spiral.
            </motion.p>

            <motion.div variants={fadeUp} className="flex items-center gap-3 flex-wrap pt-1">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                Start for free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card font-medium hover:bg-muted transition-colors"
              >
                View demo
              </Link>
            </motion.div>
          </motion.div>

          {/* Receipt-style demo card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="receipt-ticket p-6 lg:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <SplitSquareHorizontal className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest font-medium">Live balance</span>
                </div>
                <span className="text-[10px] numeric text-muted-foreground">Mar 2025</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Total spent", value: "$2,870", muted: false },
                  { label: "You're owed", value: "$227", muted: false, credit: true },
                  { label: "You owe", value: "$110", muted: false, debt: true },
                  { label: "Groups", value: "4", muted: true },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-lg border border-border/80 bg-muted/30 px-3.5 py-3"
                  >
                    <p
                      className={`text-xl font-display font-semibold numeric ${
                        s.credit ? "text-credit" : s.debt ? "text-debt" : "text-foreground"
                      }`}
                    >
                      {s.value}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed border-border pt-4 space-y-2.5">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
                  Active groups
                </p>
                {[
                  { label: "Tokyo Trip", icon: "plane", balance: "+$84" },
                  { label: "Apartment 4B", icon: "home", balance: "−$32" },
                  { label: "Friday Dinners", icon: "utensils", balance: "settled" },
                ].map((g) => (
                  <div key={g.label} className="flex items-center gap-3 text-sm">
                    <GroupIcon icon={g.icon} className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="flex-1 truncate font-medium">{g.label}</span>
                    <span
                      className={`numeric text-xs font-medium ${
                        g.balance.startsWith("+")
                          ? "text-credit"
                          : g.balance.startsWith("−")
                            ? "text-debt"
                            : "text-muted-foreground"
                      }`}
                    >
                      {g.balance}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features — bento-style */}
      <section className="py-20 px-6 md:px-10 border-t border-border bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 max-w-lg">
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
              Built for real groups
            </h2>
            <p className="text-muted-foreground mt-3 leading-relaxed">
              Roommates, trips, teams — wherever money gets shared and someone always
              ends up fronting the bill.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className={`surface rounded-xl p-5 ${
                  i === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-1" : ""
                }`}
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="w-[18px] h-[18px] text-primary" strokeWidth={1.75} />
                </div>
                <h3 className="font-display font-semibold text-[15px] mb-1.5">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 md:px-10">
        <div className="max-w-2xl mx-auto text-center">
          <div className="receipt-ticket p-10 md:p-12">
            <h2 className="font-display text-3xl font-semibold tracking-tight mb-3">
              Open your first group tab
            </h2>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
              Free to start. Add your people, log an expense, and see who owes what in seconds.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Create account
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 px-6 text-center text-xs text-muted-foreground">
        <p>© 2025 SplitWise+</p>
      </footer>
    </div>
  );
}

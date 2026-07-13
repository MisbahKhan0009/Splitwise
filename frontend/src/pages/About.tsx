import { motion } from "framer-motion";
import {
  Zap, Shield, Users, BarChart3,
  MessageSquare, Globe,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { BrandLogo } from "@/components/ui/BrandLogo";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

const stack = [
  { label: "React 18", desc: "Component-driven UI" },
  { label: "TypeScript", desc: "Full type safety" },
  { label: "Vite", desc: "Lightning-fast builds" },
  { label: "Tailwind CSS", desc: "Utility-first styling" },
  { label: "Framer Motion", desc: "Fluid animations" },
  { label: "Recharts", desc: "Data visualization" },
  { label: "React Router", desc: "Client-side routing" },
  { label: "TanStack Query", desc: "Server state management" },
];

const pillars = [
  { icon: Zap, title: "Real-time", desc: "WebSocket-powered live updates across all clients — no page refresh needed." },
  { icon: Shield, title: "Secure", desc: "JWT authentication, encrypted data storage, and proper access controls throughout." },
  { icon: Users, title: "Collaborative", desc: "Multi-user groups with role-based permissions and live activity feeds." },
  { icon: BarChart3, title: "Insightful", desc: "Spending analytics with charts to understand where your money goes." },
  { icon: MessageSquare, title: "Communicative", desc: "Per-group chat rooms with typing indicators and activity messages." },
  { icon: Globe, title: "Production-grade", desc: "Scalable architecture that mirrors real-world SaaS application patterns." },
];

export function About() {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-3xl mx-auto space-y-8">
      <motion.div variants={fadeUp} className="text-center py-8">
        <div className="flex justify-center mb-5">
          <BrandLogo size="lg" />
        </div>
        <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
          A collaborative expense sharing app built as a portfolio-grade SaaS.
          Designed around the real workflow of splitting bills — who paid, who owes,
          and how to settle up without the awkward follow-up.
        </p>
      </motion.div>

      <motion.div variants={fadeUp}>
        <h3 className="font-display font-semibold text-[15px] mb-4">Core pillars</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {pillars.map((p) => (
            <GlassCard key={p.title} padding="sm" className="flex gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <p.icon className="w-4 h-4 text-primary" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-semibold">{p.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{p.desc}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      <motion.div variants={fadeUp}>
        <GlassCard receipt>
          <h3 className="font-display font-semibold text-[15px] mb-3">Design language</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            SplitWise+ uses a ledger-inspired visual system — receipt perforations,
            ruled backgrounds, crisp bordered surfaces, and a teal-and-ink palette
            tuned for reading balances at a glance. Bricolage Grotesque carries
            headlines; DM Sans handles UI copy; IBM Plex Mono renders every number.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Receipt surfaces", "Ledger ruling", "Teal & ink", "Tabular nums", "Restrained motion"].map((tag) => (
              <span key={tag} className="px-2.5 py-1 rounded-md text-[11px] font-medium uppercase tracking-wide bg-primary/10 text-primary border border-primary/15">
                {tag}
              </span>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={fadeUp}>
        <h3 className="font-display font-semibold text-[15px] mb-4">Frontend stack</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stack.map((s) => (
            <GlassCard key={s.label} padding="sm" className="text-center">
              <p className="text-sm font-semibold">{s.label}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{s.desc}</p>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      <motion.div variants={fadeUp}>
        <div className="text-center py-4 text-xs text-muted-foreground space-y-1">
          <p>Built with intention. Every component reusable. Every animation purposeful.</p>
          <p className="text-primary/60">SplitWise+ v0.1.0 — Frontend Preview (dummy data)</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

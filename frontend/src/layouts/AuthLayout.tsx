import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface AuthLayoutProps {
  children: React.ReactNode;
  headline: string;
  subline: string;
}

export function AuthLayout({ children, headline, subline }: AuthLayoutProps) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Brand panel */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-foreground text-background relative overflow-hidden">
        <div className="absolute inset-0 ledger-bg-dark opacity-40 pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

        <Link to="/">
          <BrandLogo size="md" className="relative z-10 [&_span]:text-background [&_span_span]:text-primary" />
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative z-10 space-y-6 max-w-md"
        >
          <h1 className="font-display text-4xl xl:text-5xl font-semibold leading-[1.1] tracking-tight text-balance">
            {headline}
          </h1>
          <p className="text-background/65 text-base leading-relaxed">{subline}</p>

          <div className="receipt-ticket bg-background/95 text-foreground p-5 max-w-xs">
            <div className="flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
              <span>Group tab</span>
              <span className="numeric">#4821</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Dinner — Alex paid</span>
                <span className="numeric font-medium">$84.00</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Your share</span>
                <span className="numeric">$21.00</span>
              </div>
            </div>
            <div className="border-t border-dashed border-border mt-3 pt-3 flex justify-between items-center">
              <span className="text-xs font-medium text-credit">You&apos;re owed</span>
              <span className="numeric font-display text-lg font-semibold text-credit">$12.50</span>
            </div>
          </div>
        </motion.div>

        <p className="relative z-10 text-xs text-background/40">
          Split bills fairly. Settle up fast.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center px-6 py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-8">
            <Link to="/">
              <BrandLogo size="md" />
            </Link>
          </div>
          {children}
        </motion.div>
      </div>
    </div>
  );
}

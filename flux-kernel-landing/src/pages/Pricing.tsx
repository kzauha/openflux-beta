import Navbar from "@/components/landing/Navbar";
import FooterCTA from "@/components/landing/FooterCTA";
import ScrollArrow from "@/components/landing/ScrollArrow";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-24 lg:pb-32 relative">
        <div className="section-container">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="font-mono text-xs text-muted-foreground mb-4 tracking-widest uppercase">
              Pricing
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-4">
              Get In Early
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              You're not joining a waitlist. Full product access.
            </p>
          </motion.div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
            {/* Beta Access - Main */}
            <motion.div
              className="lg:col-span-2 border-2 border-accent bg-card p-8 lg:p-10 relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <div className="absolute top-0 right-0 bg-accent text-background font-mono text-xs px-3 py-1 font-semibold">
                BETA v0.0.1
              </div>

              <h2 className="text-2xl font-semibold text-foreground mb-2">
                OpenFlux Beta
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                Full access to the mining engine. Not a demo. Not a waitlist.
              </p>

              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-bold text-foreground font-mono">$99</span>
                <span className="text-muted-foreground text-sm">one-time</span>
                <span className="text-muted-foreground text-xs font-mono">· first 5 spots</span>
              </div>
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-2xl font-semibold text-muted-foreground font-mono line-through decoration-muted-foreground/50">$249</span>
                <span className="text-muted-foreground text-sm">per spot after</span>
              </div>

              <div className="space-y-3 mb-8">
                {[
                  "Lifetime access — pay once, keep forever",
                  "All future versions included",
                  "30-day refund if it's broken or useless",
                  "Future price: $99/month — you'll never pay that",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                Get Beta Access
              </Button>
            </motion.div>

            {/* Source Licensing - Smaller */}
            <motion.div
              className="border border-border bg-card p-6 lg:p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Source Licensing
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                Reconfigure it for your own use cases — or let me build a customized version for your world.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  "Full source access",
                  "Custom asset universes",
                  "Dedicated configuration",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Button variant="terminal" size="default" className="w-full">
                <Mail className="w-4 h-4 mr-2" />
                Contact Me
              </Button>
            </motion.div>
          </div>

          {/* Scroll Arrow */}
          <ScrollArrow />

          {/* Founder's Note */}
          <motion.div
            className="max-w-2xl mx-auto mt-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="border border-border/60 bg-card/50 p-8 lg:p-10 relative">
              {/* Subtle "note" indicator */}
              <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent" />
                Founder's Note
              </div>

              <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                <p className="text-foreground font-medium text-lg">
                  For the skeptics —
                </p>
                <p>
                  I know how it sounds. Another backtest tool. Another promise.
                </p>
                <p>
                  But it's not. Here's the actual architecture:
                </p>

                <div className="space-y-2 py-2 pl-4 border-l border-accent/30">
                  {[
                    ["Separation of times", "Oracle/observer split — your signal never sees the future"],
                    ["Shared kernel", "Same code trains and validates. No silent divergence"],
                    ["Unbiased labelling", "Every bar gets labelled, not just the convenient pivots"],
                    ["Decision trees", "Interpretable rules. Not a black box you pray works"],
                  ].map(([title, desc]) => (
                    <div key={title} className="flex items-start gap-2">
                      <span className="font-mono text-accent text-xs mt-1">→</span>
                      <div>
                        <span className="text-foreground font-medium text-sm">{title}</span>
                        <span className="text-muted-foreground text-sm"> — {desc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <p>
                  I wrote 10,000 words explaining how it works.
                </p>
                <p className="text-foreground">
                  Read the docs. Find a flaw. I'll fix it or refund you.
                </p>

                <div className="pt-4">
                  <Link to="/docs">
                    <Button variant="terminal" size="default">
                      Technical Docs →
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border/40">
                <p className="text-sm text-muted-foreground italic">
                  Why $99? Because it's early, it can have bugs, and I need real users to make it better.
                  But I don't want to gimp you — so you get everything, forever.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <FooterCTA />
    </div>
  );
};

export default Pricing;

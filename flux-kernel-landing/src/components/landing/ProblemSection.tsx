import { motion } from "framer-motion";
import { ShieldCheck, Layers, Eye, TrendingUp } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Lookahead Bias",
    subtitle: "Your indicator peaked at tomorrow's data",
    description: "Your RSI divergence looked perfect — because it used a future pivot to define itself. Most indicators repaint without you knowing. OpenFlux enforces strict oracle/observer separation so no signal ever sees what hasn't happened yet.",
    highlight: "Zero lookahead bias"
  },
  {
    icon: Layers,
    title: "Execution Leak",
    subtitle: "Your backtest bought at prices you'd never get",
    description: "Backtesting on close prices, ignoring slippage, filling at the top of a wick — your 40% annual return becomes 4% when you add real execution. We simulate fills with spread, latency, and partial execution baked in.",
    highlight: "Realistic execution"
  },
  {
    icon: Eye,
    title: "Overfitted Curves",
    subtitle: "Your strategy memorized the past",
    description: "12 parameters tuned to perfection on historical data. It's not a strategy — it's a memory. OpenFlux uses decision trees with constrained depth. Interpretable, auditable, and impossible to overfit into oblivion.",
    highlight: "No black boxes"
  },
  {
    icon: TrendingUp,
    title: "Survivorship Bias",
    subtitle: "You only tested the coins that survived",
    description: "Your universe only includes tokens that are still alive. The dead ones — the ones that would've wrecked your strategy — are conveniently missing. We test across the full historical universe, including delistings and rugs.",
    highlight: "Battle-tested"
  }
];

const ProblemSection = () => {
  return (
    <section className="py-24 lg:py-32 bg-grid-subtle relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-background/90 pointer-events-none" />
      
      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="font-mono text-xs text-muted-foreground mb-4 tracking-widest uppercase">
            The OpenFlux Difference
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight mb-4">
            Why Your Backtest Lied to You
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Most traders are trading on fabricated performance and don't even know it. 
            Here's what's actually wrong — and how OpenFlux fixes each one.
          </p>
        </div>

        {/* Reason Cards - 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              className="group relative border border-border bg-card p-6 lg:p-8 hover:border-accent/50 transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Icon */}
              <div className="w-10 h-10 border border-accent/30 bg-accent/5 flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                <reason.icon className="w-5 h-5 text-accent" />
              </div>

              {/* Subtitle - The problem */}
              <div className="font-mono text-xs text-destructive/80 mb-2 uppercase tracking-wider">
                {reason.subtitle}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {reason.description}
              </p>

              {/* Highlight tag */}
              <div className="inline-flex items-center gap-2 font-mono text-xs text-accent bg-accent/10 px-3 py-1.5 border border-accent/20">
                <span className="w-1.5 h-1.5 bg-accent" />
                {reason.highlight}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom stat bar */}
        <motion.div
          className="mt-12 border border-border bg-card/50 p-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="font-mono text-2xl text-foreground font-semibold">0%</div>
              <div className="font-mono text-xs text-muted-foreground mt-1">Lookahead Bias</div>
            </div>
            <div>
              <div className="font-mono text-2xl text-foreground font-semibold">847+</div>
              <div className="font-mono text-xs text-muted-foreground mt-1">Market Regimes Tested</div>
            </div>
            <div>
              <div className="font-mono text-2xl text-foreground font-semibold">100%</div>
              <div className="font-mono text-xs text-muted-foreground mt-1">Interpretable Rules</div>
            </div>
            <div>
              <div className="font-mono text-2xl text-accent font-semibold">Real</div>
              <div className="font-mono text-xs text-muted-foreground mt-1">Performance You Can Trust</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;

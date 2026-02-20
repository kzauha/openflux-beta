import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import StrategyMinerChat from "./StrategyMinerChat";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-grid relative pt-16">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <motion.div 
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-semibold text-foreground leading-tight tracking-tight mb-6">
              Maintain Your Edge{" "}
              <span className="text-data-positive">in Any Market Regime</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-4 leading-relaxed">
              Strategies decay. Markets shift.
            </p>
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              OpenFlux mines rules that work <span className="text-foreground font-medium">now</span> — and proves it's real.
            </p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <Button variant="hero" size="lg">
                Get Beta Access
              </Button>
            </motion.div>

            {/* Status indicators */}
            <div className="mt-12 font-mono text-xs text-muted-foreground flex items-center justify-center lg:justify-start gap-6">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent" />
                <span>v0.0.1 beta</span>
              </span>
              <span className="text-border">|</span>
              <span>Currently crypto only. FX/Stocks coming in v1 launch</span>
            </div>
          </motion.div>

          {/* Right: Animated Chat Interface */}
          <div className="flex justify-center lg:justify-end">
            <StrategyMinerChat />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
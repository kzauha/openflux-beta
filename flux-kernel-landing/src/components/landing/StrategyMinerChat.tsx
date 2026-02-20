import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

const StrategyMinerChat = () => {
  const [phase, setPhase] = useState<"typing" | "processing" | "response">("typing");
  const [typedText, setTypedText] = useState("");
  
  const userQuery = "Can you find me a BTC 4h strategy with the least drawdown?";
  
  // Typewriter effect
  useEffect(() => {
    if (phase === "typing") {
      if (typedText.length < userQuery.length) {
        const timeout = setTimeout(() => {
          setTypedText(userQuery.slice(0, typedText.length + 1));
        }, 40);
        return () => clearTimeout(timeout);
      } else {
        // Done typing, start processing after small delay
        const timeout = setTimeout(() => setPhase("processing"), 500);
        return () => clearTimeout(timeout);
      }
    }
  }, [phase, typedText]);
  
  // Processing phase
  useEffect(() => {
    if (phase === "processing") {
      const timeout = setTimeout(() => setPhase("response"), 2000);
      return () => clearTimeout(timeout);
    }
  }, [phase]);
  
  // Loop the animation
  useEffect(() => {
    if (phase === "response") {
      const timeout = setTimeout(() => {
        setPhase("typing");
        setTypedText("");
      }, 8000);
      return () => clearTimeout(timeout);
    }
  }, [phase]);

  return (
    <motion.div
      className="w-full max-w-sm border border-border bg-card overflow-hidden"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      {/* Header */}
      <div className="border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
          Strategy Interface
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-accent animate-pulse" />
          <span className="font-mono text-[10px] text-muted-foreground">LIVE</span>
        </div>
      </div>
      
      {/* Chat area */}
      <div className="p-4 space-y-4 min-h-[320px]">
        {/* User message */}
        <div className="flex flex-col items-end">
          <div className="font-mono text-[10px] text-muted-foreground mb-1.5 uppercase">
            Query
          </div>
          <div className="bg-secondary border border-border px-3 py-2 max-w-[90%]">
            <p className="text-sm text-foreground leading-relaxed">
              {typedText}
              {phase === "typing" && (
                <span className="inline-block w-0.5 h-4 bg-accent ml-0.5 animate-cursor" />
              )}
            </p>
          </div>
        </div>
        
        {/* Processing indicator */}
        <AnimatePresence>
          {phase === "processing" && (
            <motion.div
              className="flex flex-col items-start"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="font-mono text-[10px] text-muted-foreground mb-1.5 uppercase">
                System
              </div>
              <div className="bg-muted border border-border px-3 py-2">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <motion.span
                      className="w-1.5 h-1.5 bg-accent"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
                    />
                    <motion.span
                      className="w-1.5 h-1.5 bg-accent"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.span
                      className="w-1.5 h-1.5 bg-accent"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
                    />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    Mining strategy space...
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Response */}
        <AnimatePresence>
          {phase === "response" && (
            <motion.div
              className="flex flex-col items-start space-y-3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
            >
              <div className="font-mono text-[10px] text-muted-foreground uppercase">
                System
              </div>
              
              {/* Success message - IMPACT */}
              <motion.div
                className="relative w-full"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 15 }}
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 bg-data-positive/20 blur-xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.8, 0.3] }}
                  transition={{ duration: 1, times: [0, 0.3, 1] }}
                />
                <div className="relative bg-data-positive/10 border-2 border-data-positive px-4 py-3 w-full">
                  <motion.p
                    className="text-base text-data-positive font-bold tracking-wide"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    ✓ STRATEGY MINED SUCCESSFULLY
                  </motion.p>
                  <motion.p
                    className="text-xs text-data-positive/80 mt-1 font-mono"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    Confidence: 94.2% | Validated across 847 market regimes
                  </motion.p>
                </div>
              </motion.div>
              
              {/* Entry Rules */}
              <motion.div
                className="w-full border border-border bg-background p-3 space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              >
                <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  Entry Rules
                </div>
                <div className="font-mono text-xs text-foreground/80 space-y-1">
                  <div>IF RSI(14) &lt; 35</div>
                  <div>AND EMA(21) &gt; EMA(55)</div>
                  <div>AND Volume &gt; SMA(Vol, 20)</div>
                  <motion.div 
                    className="text-data-positive font-bold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    → LONG
                  </motion.div>
                </div>
              </motion.div>
              
              {/* Backtest Results */}
              <motion.div
                className="w-full border border-border bg-background p-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              >
                <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                  Backtest Results
                </div>
                <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                  <div>
                    <span className="text-muted-foreground">Win Rate:</span>
                    <motion.span 
                      className="text-foreground ml-1 font-semibold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      62.4%
                    </motion.span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Profit Factor:</span>
                    <motion.span 
                      className="text-data-positive ml-1 font-bold"
                      initial={{ opacity: 0, scale: 1.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6, type: "spring" }}
                    >
                      2.31
                    </motion.span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Sharpe:</span>
                    <motion.span 
                      className="text-foreground ml-1 font-semibold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 }}
                    >
                      1.87
                    </motion.span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Trades:</span>
                    <motion.span 
                      className="text-foreground ml-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                    >
                      147
                    </motion.span>
                  </div>
                </div>
              </motion.div>
              
              {/* Equity Curve */}
              <motion.div
                className="w-full border border-border bg-background p-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              >
                <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-2">
                  Equity Curve
                </div>
                <div className="h-12 flex items-end gap-0.5">
                  {[20, 25, 22, 30, 28, 35, 32, 40, 38, 45, 42, 50, 48, 55, 52, 60, 58, 65, 70, 75].map((height, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-data-positive/70"
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 0.6 + i * 0.03, duration: 0.2, type: "spring" }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-1 font-mono text-[10px] text-muted-foreground">
                  <span>Jan 2023</span>
                  <span>Dec 2024</span>
                </div>
              </motion.div>
              
              {/* Max Drawdown - Highlighted as achievement */}
              <motion.div
                className="w-full border border-border bg-background p-3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                    Max Drawdown
                  </div>
                  <motion.div 
                    className="flex items-center gap-2"
                    initial={{ scale: 1.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1, type: "spring", stiffness: 300 }}
                  >
                    <span className="font-mono text-lg text-foreground font-bold">-8.7%</span>
                    <span className="text-[10px] font-mono text-data-positive bg-data-positive/10 px-1.5 py-0.5 border border-data-positive/30">
                      OPTIMAL
                    </span>
                  </motion.div>
                </div>
                
                {/* Comparison visualization */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-muted-foreground w-16">Yours</span>
                    <div className="flex-1 h-1.5 bg-muted overflow-hidden">
                      <motion.div
                        className="h-full bg-data-positive"
                        initial={{ width: 0 }}
                        animate={{ width: "35%" }}
                        transition={{ delay: 1.1, duration: 0.6, type: "spring" }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-data-positive w-10 text-right">8.7%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-muted-foreground w-16">Industry</span>
                    <div className="flex-1 h-1.5 bg-muted overflow-hidden">
                      <motion.div
                        className="h-full bg-muted-foreground/40"
                        initial={{ width: 0 }}
                        animate={{ width: "80%" }}
                        transition={{ delay: 1.2, duration: 0.6, type: "spring" }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground w-10 text-right">~20%</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default StrategyMinerChat;

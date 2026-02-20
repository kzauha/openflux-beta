import { motion } from "framer-motion";
import { Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const FooterCTA = () => {
  return (
    <footer className="py-16 lg:py-20 border-t border-border bg-background">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="font-mono text-sm tracking-wider text-foreground mb-4">
              OpenFlux
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Systematic strategy mining infrastructure. Rules that work now — with proof.
            </p>
            <div className="mt-6 font-mono text-[10px] text-muted-foreground/60">
              © 2025 OpenFlux Research
            </div>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">
              Navigate
            </div>
            <div className="space-y-3">
              {[
                { label: "Documentation", to: "/docs" },
                { label: "Pricing", to: "/pricing" },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                >
                  {link.label}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">
              Contact
            </div>
            <div className="space-y-3">
              <a
                href="mailto:research@openflux.io"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                research@openflux.io
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default FooterCTA;

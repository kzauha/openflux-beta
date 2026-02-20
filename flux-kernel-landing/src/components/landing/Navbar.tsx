import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="section-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="font-mono text-sm tracking-wider text-foreground hover:text-accent transition-colors">
            OpenFlux
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-6">
            <Link to="/docs" className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest">
              Docs
            </Link>
            <Link to="/pricing">
              <Button variant="terminal" size="sm">
                Pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
 
 export default Navbar;
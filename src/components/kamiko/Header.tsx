import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

interface HeaderProps {
  onNavigate: (page: "home" | "product") => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-[1000] bg-background/90 backdrop-blur-md transition-all ${
      scrolled ? "border-b border-border" : ""}`
      }>
      
      <div className="kamiko-container flex items-center justify-between h-[72px]">
        <button
          onClick={() => onNavigate("home")}
          className="font-serif text-2xl">
          Kamiko
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => onNavigate("home")} className="text-[15px] font-medium hover:text-muted-foreground transition-colors">
            Shop
          </button>
          <a href="#how-it-works" className="text-[15px] font-medium hover:text-muted-foreground transition-colors">
            How It Works
          </a>
          <a href="#faq" className="text-[15px] font-medium hover:text-muted-foreground transition-colors">
            FAQ
          </a>
          <button
            onClick={() => {
              onNavigate("product");
              setTimeout(() => {
                document.getElementById("product-component-1776124431996")?.scrollIntoView({ behavior: "smooth", block: "center" });
              }, 100);
            }}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-md text-[15px] font-medium hover:opacity-90 hover:-translate-y-px transition-all">
            Buy Now
          </button>
        </nav>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-3">
          
          <button
            onClick={() => {
              onNavigate("product");
              setTimeout(() => {
                document.getElementById("product-component-1776124431996")?.scrollIntoView({ behavior: "smooth", block: "center" });
              }, 100);
            }}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium">
            Buy now    
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen &&
      <div className="md:hidden border-t border-border bg-background animate-fade-in">
          <div className="kamiko-container py-4 flex flex-col gap-4">
            <button onClick={() => {onNavigate("home");setMenuOpen(false);}} className="text-[15px] font-medium text-left">Shop</button>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="text-[15px] font-medium">How It Works</a>
            <a href="#faq" onClick={() => setMenuOpen(false)} className="text-[15px] font-medium">FAQ</a>
          </div>
        </div>
      }
    </header>);
}

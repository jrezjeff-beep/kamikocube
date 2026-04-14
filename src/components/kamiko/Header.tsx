import { useEffect, useState } from "react";
import { Menu, Loader2 } from "lucide-react";
import { useShopifyProducts } from "@/hooks/useShopifyProducts";
import { buyNowDirectCheckout } from "@/lib/shopify";

interface HeaderProps {
  onNavigate: (page: "home" | "product") => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [buying, setBuying] = useState(false);
  const { data: products } = useShopifyProducts();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleBuyNow = async () => {
    const firstVariant = products?.[0]?.node?.variants?.edges?.[0]?.node;
    if (!firstVariant) {
      onNavigate("product");
      return;
    }
    setBuying(true);
    try {
      await buyNowDirectCheckout(firstVariant.id);
    } finally {
      setBuying(false);
    }
  };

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
            onClick={handleBuyNow}
            disabled={buying}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-md text-[15px] font-medium hover:opacity-90 hover:-translate-y-px transition-all disabled:opacity-70">
            {buying ? <Loader2 className="h-4 w-4 animate-spin" /> : "Buy Now"}
          </button>
        </nav>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={handleBuyNow}
            disabled={buying}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium disabled:opacity-70">
            {buying ? <Loader2 className="h-4 w-4 animate-spin" /> : "Buy now"}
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

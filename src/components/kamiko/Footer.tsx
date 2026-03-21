interface Props {
  onNavigate: (page: "home" | "product") => void;
}

export function Footer({ onNavigate }: Props) {
  return (
    <footer className="border-t border-border pt-16 pb-8">
      <div className="kamiko-container">
        <div className="grid grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="font-serif text-2xl mb-4">Kamiko Cub </div>
            <p className="text-sm text-muted-foreground">A tool for focused work.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><button onClick={() => onNavigate("product")} className="hover:text-foreground transition-colors">Kamiko Cube</button></li>
              <li><a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a></li>
              <li><a href="#faq" className="hover:text-foreground transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Reviews</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>hello@kamikocube.com</li>
              <li>@kamikocube</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-border flex justify-between text-xs text-muted-foreground">
          <div>© 2025 Kamiko. All rights reserved.</div>
          <div>Designed for focus.</div>
        </div>
      </div>
    </footer>);

}
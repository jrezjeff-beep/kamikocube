import heroImg from "@/assets/kamiko-hero.jpg";

interface HeroProps {
  onBuy: () => void;
}

export function Hero({ onBuy }: HeroProps) {
  return (
    <section
      className="relative min-h-[85vh] flex items-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroImg})` }}>
      
      <div className="absolute inset-0 bg-foreground/50" />
      <div className="relative z-10 section-padding kamiko-container w-full">
        <div className="max-w-xl text-center md:text-left">
          <h1 className="font-serif text-[40px] md:text-[56px] leading-[1.1] mb-6 text-primary-foreground">
            Flip once.<br />Start working.
          </h1>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-[65ch] text-center">
            A physical timer cube that removes the friction of starting. No app. No distractions. Just focused work.
          
          
          </p>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <button onClick={onBuy} className="bg-primary-foreground text-primary px-6 py-3 rounded-md text-[15px] font-medium hover:opacity-90 hover:-translate-y-px transition-all w-full md:w-auto">
              
              Get Your Kamiko Cube — $49
            </button>
            <a href="#how-it-works" className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              See how it works ↓
            </a>
          </div>

          {/* Review snippet */}
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) =>
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                )}
              </div>
              <span className="text-primary-foreground font-medium text-sm">4.9/5</span>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              "Finally stopped losing hours to my phone. I placed it on my desk and just… started." <span className="whitespace-nowrap">— Dwayne J.</span>
            </p>
          </div>

          {/* Social proof badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2">
            {["30-Day Returns", "Free Shipping", "No App Required"].map((label) => (
              <span key={label} className="flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-primary-foreground/70 font-medium">
                <svg className="w-3.5 h-3.5 text-primary-foreground/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>);

}
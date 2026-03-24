import heroImg from "@/assets/kamiko-hero.jpg";

interface HeroProps {
  onBuy: () => void;
}

export function Hero({ onBuy }: HeroProps) {
  return (
    <section className="w-full">
      {/* Hero with background image */}
      <div
        className="relative min-h-[85vh] flex flex-col justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 kamiko-container px-6 pt-40 pb-20 md:py-24">
          <div className="max-w-xl text-center md:text-left">
            <h1 className="font-serif text-[36px] md:text-[56px] leading-[1.1] mb-5 text-white">
              Flip once.<br />Start working.
            </h1>
            <p className="text-base md:text-lg mb-8 max-w-[50ch] mx-auto md:mx-0 text-white/80">
              A physical timer cube that removes the friction of starting. No app. No distractions. Just focused work.
            </p>
            <div className="flex flex-col items-center md:items-start gap-4">
              <button
                onClick={onBuy}
                className="bg-white px-6 py-3 rounded-md text-[15px] font-medium hover:opacity-90 hover:-translate-y-px transition-all w-full md:w-auto"
                style={{ color: "#1a1a2e" }}
              >
                Get Your Kamiko Cube — $30
              </button>
              <a
                href="#how-it-works"
                className="text-sm font-medium transition-colors text-white/80 hover:text-white"
              >
                See how it works ↓
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Social proof */}
      <div className="px-6 py-5 kamiko-container bg-background">
        <div className="max-w-xl mx-auto md:mx-0 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>
              "Finally stopped losing hours to my phone. I placed it on my desk and just… started." <span className="whitespace-nowrap">— Dwayne J.</span>
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2">
            {["30-Day Returns", "Free Shipping", "No App Required"].map((label) => (
              <span key={label} className="flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] font-medium" style={{ color: "#6b7280" }}>
                <svg className="w-3.5 h-3.5" style={{ color: "#1a1a2e" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

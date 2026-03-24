import heroImg from "@/assets/kamiko-hero.jpg";

interface HeroProps {
  onBuy: () => void;
}

export function Hero({ onBuy }: HeroProps) {
  return (
    <section className="w-full bg-background">
      {/* Desktop: side-by-side | Mobile: stacked */}
      <div className="kamiko-container px-6 pt-16 pb-10 md:pt-20 md:pb-16 md:grid md:grid-cols-2 md:gap-12 md:items-center">
        {/* Text content */}
        <div className="max-w-xl mx-auto text-center md:text-left md:mx-0">
          <h1
            className="font-serif text-[36px] md:text-[56px] leading-[1.1] mb-5"
            style={{ color: "#1a1a2e" }}
          >
            Flip once.<br />Start working.
          </h1>
          <p className="text-base md:text-lg mb-8 max-w-[50ch] mx-auto md:mx-0" style={{ color: "#6b7280" }}>
            A physical timer cube that removes the friction of starting. No app. No distractions. Just focused work.
          </p>
          <div className="flex flex-col items-center md:items-start gap-4">
            <button
              onClick={onBuy}
              className="px-6 py-3 rounded-md text-[15px] font-medium hover:opacity-90 hover:-translate-y-px transition-all w-full md:w-auto"
              style={{ backgroundColor: "#1a1a2e", color: "#ffffff" }}
            >
              Get Your Kamiko Cube — $30
            </button>
            <a
              href="#how-it-works"
              className="text-sm font-medium transition-colors"
              style={{ color: "#6b7280" }}
            >
              See how it works ↓
            </a>
          </div>
        </div>

        {/* Desktop product image — visible only on md+ */}
        <div className="hidden md:block">
          <img
            src={heroImg}
            alt="Kamiko Cube on desk"
            className="w-full h-auto max-h-[560px] object-contain rounded-lg"
          />
        </div>
      </div>

      {/* Mobile product image — full width */}
      <div className="w-full md:hidden">
        <img
          src={heroImg}
          alt="Kamiko Cube on desk"
          className="w-full h-[320px] object-cover"
        />
      </div>

      {/* Social proof — centered on mobile, left-aligned on desktop */}
      <div className="px-6 py-5 kamiko-container">
        <div className="max-w-xl mx-auto md:mx-0 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="font-medium text-sm" style={{ color: "#1a1a2e" }}>4.9/5</span>
            </div>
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

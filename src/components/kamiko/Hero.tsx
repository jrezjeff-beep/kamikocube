import heroImg from "@/assets/kamiko-hero.jpg";

interface HeroProps {
  onBuy: () => void;
}

export function Hero({ onBuy }: HeroProps) {
  return (
    <section className="w-full">
      {/* Hero with background image */}
      <div
        className="relative min-h-[92vh] md:max-h-[88vh] flex flex-col bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 kamiko-container px-6 pb-16 md:py-24 flex-1 flex flex-col justify-center">
          <div className="max-w-xl text-center md:text-left">
            <h1 className="font-serif text-[38px] md:text-[56px] leading-[1.1] mb-7 text-white">
              Flip once.<br />Start working.
            </h1>
            <p className="text-base md:text-lg mb-10 max-w-[50ch] mx-auto md:mx-0 text-white/80">
              A physical timer cube that removes the friction of starting. No app. No distractions. Just focused work.
            </p>
            <div className="flex flex-col items-center md:items-start gap-5 mt-14">
              <button
                onClick={onBuy}
                className="bg-white px-6 py-3.5 rounded-md text-[15px] font-medium hover:opacity-90 hover:-translate-y-px transition-all w-full md:w-auto"
                style={{ color: "#1a1a2e" }}
              >
                Get Your Kamiko Cube — $35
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

        <div className="relative z-10 kamiko-container px-6 pb-20">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-3">
            {["30-Day Returns", "Free Shipping", "No App Required"].map((label) => (
              <span key={label} className="flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] font-medium text-white/70">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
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

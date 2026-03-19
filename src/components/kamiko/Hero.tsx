import heroImg from "@/assets/kamiko-hero.jpg";

interface HeroProps {
  onBuy: () => void;
}

export function Hero({ onBuy }: HeroProps) {
  return (
    <section
      className="relative min-h-[85vh] flex items-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="absolute inset-0 bg-foreground/50" />
      <div className="relative z-10 section-padding kamiko-container w-full">
        <div className="max-w-xl text-center md:text-left">
          <h1 className="font-serif text-[40px] md:text-[56px] leading-[1.1] mb-6 text-primary-foreground">
            Flip once.<br />Start working.
          </h1>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-[65ch]">
            A physical timer cube that removes the friction of starting. No app. No distractions. Just focused work.
          </p>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <button
              onClick={onBuy}
              className="bg-primary-foreground text-primary px-6 py-3 rounded-md text-[15px] font-medium hover:opacity-90 hover:-translate-y-px transition-all w-full md:w-auto"
            >
              Get Your Kamiko Cube — $49
            </button>
            <a href="#how-it-works" className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              See how it works ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

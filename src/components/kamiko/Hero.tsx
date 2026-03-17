import heroImg from "@/assets/kamiko-hero.jpg";

interface HeroProps {
  onBuy: () => void;
}

export function Hero({ onBuy }: HeroProps) {
  return (
    <section className="section-padding kamiko-container">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16 items-center">
        <div className="text-center md:text-left">
          <h1 className="font-serif text-[40px] md:text-[56px] leading-[1.1] mb-6">
            Flip once.<br />Start working.
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-[65ch] mx-auto md:mx-0">
            A physical timer cube that removes the friction of starting. No app. No distractions. Just focused work.
          </p>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <button
              onClick={onBuy}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-md text-[15px] font-medium hover:opacity-90 hover:-translate-y-px transition-all w-full md:w-auto"
            >
              Get Your Kamiko Cube — $49
            </button>
            <a href="#how-it-works" className="text-sm font-medium hover:text-muted-foreground transition-colors">
              See how it works ↓
            </a>
          </div>
        </div>
        <div className="order-first md:order-last">
          <img
            src={heroImg}
            alt="Kamiko Cube timer on a clean desk"
            className="w-full aspect-[4/5] object-cover rounded-lg"
          />
        </div>
      </div>
    </section>
  );
}

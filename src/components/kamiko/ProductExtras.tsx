import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";

const checkIcon = (
  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="#c9a96e" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const boxItems = [
  "Kamiko Cube timer",
  "1× AA battery pre-installed",
  "Quick start card",
  "Gift-ready minimal packaging",
];

const timerModes = ["5 minutes", "10 minutes", "30 minutes", "60 minutes", "Custom time mode"];
const details = [
  "No app or Bluetooth required",
  "Mute option available",
  "1× AA battery included",
  "6–12 month battery life",
  "Available in Black and White",
];

const faqItems = [
  {
    q: "Why not just use my phone timer?",
    a: "Your phone timer starts a countdown. Kamiko starts a session. Picking up your phone means seeing notifications and fighting temptation. Kamiko removes that loop entirely.",
  },
  {
    q: "Can I change the preset times?",
    a: "Flip to whichever face matches your session — 5, 10, 30, or 60 minutes, or set your own custom time. The choice is physical and deliberate, not digital.",
  },
  {
    q: "Does it make noise?",
    a: "Yes it beeps when the session ends. If you prefer silence — in a shared office, late at night — there is a mute option built in.",
  },
  {
    q: "What if it doesn't work for me?",
    a: "30-day returns, no questions asked. Use it every day for a month. If it hasn't changed how you work, send it back for a full refund.",
  },
];

export function ProductExtras() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const revealBox = useReveal();
  const revealSpecs = useReveal();
  const revealCta = useReveal();
  const revealFaq = useReveal();

  return (
    <>
      {/* What's in the box */}
      <section ref={revealBox} className="py-14 md:py-24 kamiko-container reveal">
        <h2 className="font-serif text-[32px] md:text-[40px] mb-8 md:mb-10">What's in the box.</h2>
        <ul className="space-y-4 md:space-y-5">
          {boxItems.map((item) => (
            <li key={item} className="flex items-center gap-3 text-[15px] md:text-[17px]">
              {checkIcon}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Specs */}
      <section ref={revealSpecs} className="py-14 md:py-24 kamiko-container reveal">
        <div className="grid md:grid-cols-2 gap-8 md:gap-0">
          <div className="md:pr-14 md:border-r" style={{ borderColor: "#c9a96e" }}>
            <h3 className="font-serif text-xl md:text-2xl mb-5 md:mb-7">Timer Modes</h3>
            <ul className="space-y-3 md:space-y-4">
              {timerModes.map((m) => (
                <li key={m} className="flex items-center gap-3 text-[15px] md:text-[17px]">
                  {checkIcon}
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:pl-14">
            <h3 className="font-serif text-xl md:text-2xl mb-5 md:mb-7">Details</h3>
            <ul className="space-y-3 md:space-y-4">
              {details.map((d) => (
                <li key={d} className="flex items-center gap-3 text-[15px] md:text-[17px]">
                  {checkIcon}
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Repeat buy CTA */}
      <section ref={revealCta} className="py-16 md:py-28 reveal" style={{ backgroundColor: "#f5f0e8" }}>
        <div className="kamiko-container text-center">
          <h2 className="font-serif italic text-[36px] md:text-[52px] mb-3" style={{ color: "#1a1a2e" }}>Ready to start?</h2>
          <div className="font-serif text-[32px] md:text-[38px] mb-8 md:mb-10" style={{ color: "#1a1a2e" }}>$35</div>
          <button
            className="w-full max-w-lg mx-auto block h-14 md:h-16 rounded-md font-medium text-[15px] md:text-base transition-opacity hover:opacity-90"
            style={{ backgroundColor: "#1a1a2e", color: "#f5f0e8" }}
          >
            Add to Cart — $35
          </button>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-6 md:mt-8 text-xs md:text-sm" style={{ color: "rgba(26,26,46,0.4)" }}>
            <span className="text-muted-foreground">✓ Free Shipping</span>
            <span>·</span>
            <span className="text-muted-foreground">✓ 30-Day Returns</span>
            <span>·</span>
            <span className="text-muted-foreground">✓ 1-Year Warranty</span>
          </div>
        </div>
      </section>

      {/* Product FAQ */}
      <section ref={revealFaq} className="py-14 md:py-24 kamiko-container reveal">
        <h2 className="font-serif text-[32px] md:text-[40px] mb-10 md:mb-14">Frequently asked questions.</h2>
        <div className="max-w-3xl">
          {faqItems.map((item, i) => (
            <div key={i} className="border-b border-border">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full py-6 md:py-7 flex justify-between items-center text-left text-lg md:text-xl font-medium bg-transparent"
                aria-expanded={openFaq === i}
              >
                {item.q}
                <span
                  className="text-xl transition-transform duration-300"
                  style={{ color: "#c9a96e", transform: openFaq === i ? "rotate(45deg)" : "none" }}
                >
                  +
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: openFaq === i ? "200px" : "0" }}
              >
                <p className="pb-6 text-[15px] md:text-base text-muted-foreground leading-relaxed">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mini footer */}
      <div className="section-padding kamiko-container text-center">
        <p className="text-sm text-muted-foreground">
          hello@kamikocube.com · Free shipping · 30-day returns · Privacy Policy
        </p>
      </div>
    </>
  );
}

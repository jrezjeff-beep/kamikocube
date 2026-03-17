import { useState } from "react";
import { useReveal } from "@/hooks/useReveal";

interface FAQItem {
  q: string;
  a: string;
}

interface Props {
  items?: FAQItem[];
  title?: string;
}

const defaultFAQ: FAQItem[] = [
  { q: "How does the timer start?", a: "Lift the cube off the desk surface and place it back down. The motion sensor detects the placement and starts the countdown." },
  { q: "Can I change the timer duration?", a: "The default interval is 25 minutes — the standard Pomodoro block. A 50-minute mode is available by double-tapping the top face." },
  { q: "Does it need charging?", a: "Yes. USB-C. Battery lasts approximately 3 weeks on a single charge with normal daily use." },
  { q: "Is there an app?", a: "No. Deliberately. The entire point of Kamiko Cube is to keep your phone out of the equation." },
  { q: "What's your return policy?", a: "30-day returns. If it doesn't change how you work, send it back. No questions asked." },
];

export function FAQSection({ items = defaultFAQ, title = "Questions." }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useReveal();

  return (
    <section id="faq" ref={ref} className="section-padding kamiko-container reveal">
      <h2 className="font-serif text-[32px] mb-12">{title}</h2>
      <div>
        {items.map((item, i) => (
          <div key={i} className="border-b border-border">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full py-6 flex justify-between items-center text-left text-lg font-medium bg-transparent"
              aria-expanded={openIndex === i}
            >
              {item.q}
              <span className={`transition-transform duration-300 text-xl ${openIndex === i ? "rotate-45" : ""}`}>+</span>
            </button>
            <div
              className="overflow-hidden transition-all duration-300"
              style={{ maxHeight: openIndex === i ? "200px" : "0" }}
            >
              <p className="pb-6 text-[15px] text-muted-foreground">{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { useReveal } from "@/hooks/useReveal";
import { useEffect, useRef } from "react";
import cubePickupImg from "@/assets/kamiko-cube-pickup.png";

const steps = [
  {
    number: "01",
    title: "Pick it up",
    description: "The cube sits on your desk. When you're ready to start, you lift it.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M16 16V28" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 10L16 16L28 10" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Place it down",
    description: "Set it flat on the desk. The timer starts at 25:00.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="14" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 4V11M16 11L12 7M16 11L20 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Work until it ends",
    description: "Phone stays down. The cube counts. You build the habit.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 10V16L20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

function TimelineStep({ step, isLast, delay }: { step: typeof steps[0]; isLast: boolean; delay: number }) {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('opacity-100', 'translate-y-0'), delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={elRef} className={`relative pl-7 opacity-0 translate-y-4 transition-all duration-500 ease-out ${!isLast ? 'pb-8' : ''}`}>
      <div className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-[#1a1a2e] -translate-x-[calc(50%-0.5px)]" />
      <span className="text-xs font-semibold text-[#c9a96e] tracking-wide mb-1 block">{step.number}</span>
      <h3 className="font-serif text-[20px] text-[#1a1a2e] mb-1">{step.title}</h3>
      <p className="text-muted-foreground text-[13px] leading-[1.65]">{step.description}</p>
    </div>
  );
}

export function ProblemSection() {
  const ref = useReveal();

  return (
    <section id="how-it-works" ref={ref} className="section-padding reveal bg-secondary/50">
      <div className="kamiko-container">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px w-12 bg-muted-foreground/40" />
          <p className="text-muted-foreground text-[13px] tracking-[0.15em] uppercase">How It Works</p>
        </div>
        <h2 className="text-[32px] md:text-[42px] text-left mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Three steps. That's all it takes.</h2>
        <p className="text-muted-foreground text-[15px] leading-relaxed max-w-[520px] mb-10">
          No accounts. No setup. No learning curve. Just a single, intentional gesture to start your focus session.
        </p>

        <div className="mb-14 max-w-[960px] mx-auto overflow-hidden rounded-xl group cursor-pointer">
          <img
            src={cubePickupImg}
            alt="Hand picking up the Kamiko Cube from a desk"
            className="w-full h-auto md:h-[480px] object-contain md:object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Mobile: timeline layout */}
        <div className="md:hidden max-w-[960px] mx-auto pl-2">
          <div className="relative ml-3">
            {/* Vertical timeline line */}
            <div className="absolute left-0 top-2 bottom-2 w-px bg-[#1a1a2e]/20" />

            {steps.map((step, i) => (
              <TimelineStep key={step.number} step={step} isLast={i === steps.length - 1} delay={i * 150} />
            ))}
          </div>
        </div>

        {/* Desktop: card layout */}
        <div className="hidden md:grid grid-cols-3 gap-5 max-w-[960px] mx-auto">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="relative bg-card rounded-xl border border-border p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)] group"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <span className="absolute top-6 right-6 text-[48px] font-serif text-muted-foreground/10 leading-none select-none">
                {step.number}
              </span>

              <div className="w-14 h-14 rounded-lg bg-secondary flex items-center justify-center mb-6 text-foreground group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                {step.icon}
              </div>
              <h3 className="font-serif text-[22px] mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-[15px] leading-[1.7]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

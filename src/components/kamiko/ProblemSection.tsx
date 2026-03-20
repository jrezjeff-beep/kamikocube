import { useReveal } from "@/hooks/useReveal";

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

export function ProblemSection() {
  const ref = useReveal();

  return (
    <section id="how-it-works" ref={ref} className="section-padding reveal bg-secondary/50">
      <div className="kamiko-container">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px w-12 bg-muted-foreground/40" />
          <p className="text-muted-foreground text-[13px] tracking-[0.15em] uppercase">How It Works</p>
          <div className="h-px w-12 bg-muted-foreground/40" />
        </div>
        <h2 className="font-serif text-[32px] md:text-[42px] text-center mb-16">Three steps. That's all it takes.</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[960px] mx-auto relative">
          {/* Connecting line on desktop */}
          <div className="hidden md:block absolute top-[52px] left-[16.67%] right-[16.67%] h-px bg-border" />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className="relative bg-card rounded-xl border border-border p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <div className="w-[72px] h-[72px] rounded-full bg-secondary flex items-center justify-center mx-auto mb-5 text-foreground">
                {step.icon}
              </div>
              <span className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground font-medium">Step {step.number}</span>
              <h3 className="font-serif text-[22px] mt-2 mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-[15px] leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

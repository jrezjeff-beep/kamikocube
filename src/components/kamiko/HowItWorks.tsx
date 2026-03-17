import { useReveal } from "@/hooks/useReveal";

const steps = [
  { num: 1, title: "Pick it up", desc: "The cube sits on your desk. When you're ready to start, you lift it." },
  { num: 2, title: "Place it down", desc: "Set it flat on the desk. The timer starts at 25:00." },
  { num: 3, title: "Work until it ends", desc: "Phone stays down. The cube counts. You build the habit." },
];

export function HowItWorks() {
  const ref = useReveal();

  return (
    <section id="how-it-works" ref={ref} className="section-padding kamiko-container reveal">
      <div className="text-center max-w-[640px] mx-auto mb-16">
        <h2 className="font-serif text-[32px]">Three steps. Then work.</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative">
        {/* Connecting line on desktop */}
        <div className="hidden md:block absolute top-4 left-0 w-full h-px bg-border z-0" />
        {steps.map((s) => (
          <div key={s.num} className="relative z-10">
            <div className="w-8 h-8 rounded-full bg-foreground text-primary-foreground flex items-center justify-center text-sm mb-6">
              {s.num}
            </div>
            <h3 className="font-sans font-medium text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

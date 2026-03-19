import { useReveal } from "@/hooks/useReveal";

const steps = [
  {
    number: "01",
    title: "Pick it up",
    description: "The cube sits on your desk. When you're ready to start, you lift it.",
  },
  {
    number: "02",
    title: "Place it down",
    description: "Set it flat on the desk. The timer starts at 25:00.",
  },
  {
    number: "03",
    title: "Work until it ends",
    description: "Phone stays down. The cube counts. You build the habit.",
  },
];

export function ProblemSection() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding kamiko-container reveal">
      <h2 className="font-serif text-[32px] text-center mb-12">How It Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[960px] mx-auto">
        {steps.map((step) => (
          <div key={step.number} className="text-center">
            <span className="text-[48px] font-serif text-muted-foreground/40">{step.number}</span>
            <h3 className="font-serif text-[22px] mt-2 mb-3">{step.title}</h3>
            <p className="text-muted-foreground text-[15px]">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

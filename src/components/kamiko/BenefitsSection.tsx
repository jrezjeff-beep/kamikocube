import { useReveal } from "@/hooks/useReveal";

const benefits = [
  { icon: "cube", title: "One motion to start", desc: "Lift and place the cube. The timer starts. No login, no settings, no decision fatigue." },
  { icon: "circle", title: "No notifications. Ever.", desc: "Kamiko Cube has no app, no Bluetooth, no subscription. It just counts down." },
  { icon: "diamond", title: "25 minutes by default", desc: "The Pomodoro interval, hardcoded. Enough time to go deep without burning out." },
  { icon: "rounded", title: "Stays on your desk", desc: "Physical presence matters. You see it. It nudges you before you pick up your phone." },
];

const icons: Record<string, JSX.Element> = {
  cube: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  circle: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18.01"/><line x1="2" y1="4" x2="22" y2="20"/></svg>,
  diamond: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  rounded: <svg width="16" height="16" viewBox="0 0 16 16"><rect width="10" height="10" x="3" y="3" rx="2" fill="currentColor" /></svg>,
  outline: <svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 4H12V12H4V4Z" stroke="currentColor" fill="none" /></svg>,
  dot: <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="4" fill="currentColor" /></svg>,
};

export function BenefitsSection() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding kamiko-container reveal">
      <div className="max-w-[640px] mb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Built Different</p>
        <div className="h-px w-12 bg-foreground/20 mb-4" />
        <h2 className="font-serif text-[32px]">Built around how focus actually works.</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {benefits.map((b) => (
          <div key={b.title} className="bg-card p-8 rounded-xl border border-border hover:shadow-[var(--shadow-md)] transition-all duration-300 hover:-translate-y-1">
            <div className="w-8 h-8 bg-background rounded-md flex items-center justify-center mb-6">
              {icons[b.icon]}
            </div>
            <h3 className="font-sans font-medium text-lg mb-2">{b.title}</h3>
            <p className="text-sm text-muted-foreground">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

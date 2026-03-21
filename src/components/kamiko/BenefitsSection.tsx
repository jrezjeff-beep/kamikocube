import { useReveal } from "@/hooks/useReveal";

const benefits = [
  { icon: "cube", title: "One motion to start", desc: "Lift and place the cube. The timer starts. No login, no settings, no decision fatigue." },
  { icon: "circle", title: "No notifications. Ever.", desc: "Kamiko Cube has no app, no Bluetooth, no subscription. It just counts down." },
  { icon: "diamond", title: "25 minutes by default", desc: "The Pomodoro interval, hardcoded. Enough time to go deep without burning out." },
  { icon: "rounded", title: "Stays on your desk", desc: "Physical presence matters. You see it. It nudges you before you pick up your phone." },
];

const icons: Record<string, JSX.Element> = {
  rect: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
  circle: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18.01"/><line x1="2" y1="4" x2="22" y2="20"/></svg>,
  diamond: <svg width="16" height="16" viewBox="0 0 16 16"><path d="M2 8L8 2L14 8L8 14Z" fill="currentColor" /></svg>,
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

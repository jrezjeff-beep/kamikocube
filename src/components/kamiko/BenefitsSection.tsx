import { useReveal } from "@/hooks/useReveal";
import { Pencil, Clock } from "lucide-react";
import benefitsLifestyle from "@/assets/benefits-lifestyle.jpg";

const benefits = [
{ icon: "rect", title: "One motion to start", desc: "Lift and place the cube. The timer starts. No login, no settings, no decision fatigue." },
{ icon: "circle", title: "Your Time. Your Rules", desc: "Four preset intervals built into the side — pick one and go. Or dial in your own time and work the way your brain actually operates." },
{ icon: "diamond", title: "One Cue. One Habit.", desc: "A physical object on your desk signals to your brain that this time is protected. One session builds the next, until returning to focus becomes automatic." },
{ icon: "rounded", title: "No notifications. Ever.", desc: "No notifications. No temptation. No screen. The Cube sits on your desk so your phone doesn't have to." }];


const icons: Record<string, JSX.Element> = {
  rect: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>,
  circle: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12" y2="18.01" /><line x1="2" y1="4" x2="22" y2="20" /></svg>,
  diamond: <Clock size={16} />,
  rounded: <Pencil size={16} />,
  outline: <svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 4H12V12H4V4Z" stroke="currentColor" fill="none" /></svg>,
  dot: <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="4" fill="currentColor" /></svg>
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
      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        <div className="rounded-xl overflow-hidden">
          <img src={benefitsLifestyle} alt="Kamiko Cube on a minimal workspace desk" className="w-full h-full object-cover rounded-xl" />
        </div>
        <div className="flex flex-col md:grid md:grid-rows-4 md:gap-4">
          {benefits.map((b, i) =>
            <div key={b.title} className={`
              md:bg-card md:p-6 md:rounded-xl md:border md:border-border md:hover:shadow-[var(--shadow-md)] md:transition-all md:duration-300 md:hover:-translate-y-1
              py-4 ${i < benefits.length - 1 ? 'border-b border-border' : ''}
            `}>
              <div className="flex items-start gap-3 md:gap-4">
                <div className="w-5 h-5 md:w-8 md:h-8 md:bg-background md:rounded-md flex items-center justify-center shrink-0 mt-0.5 md:mt-0">
                  {icons[b.icon]}
                </div>
                <div>
                  <h3 className="font-sans text-sm md:text-base mb-0.5 md:mb-1 font-medium md:font-normal text-foreground">{b.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">{b.desc}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}
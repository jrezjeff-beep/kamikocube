import { useReveal } from "@/hooks/useReveal";

export function FounderSection() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding kamiko-container reveal">
      <div className="max-w-[640px] mx-auto text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full ring-2 ring-border overflow-hidden bg-secondary">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
            alt="Founder portrait"
            className="w-full h-full object-cover"
          />
        </div>

        <blockquote className="font-serif text-[22px] md:text-[26px] leading-[1.4] text-foreground mb-6">
          "I built Kamiko because I was tired of needing willpower just to start a timer."
        </blockquote>

        <div className="h-px w-12 bg-muted-foreground/40 mx-auto mb-4" />

        <p className="text-sm font-medium text-foreground tracking-wide">Alex Kamiko</p>
        <p className="text-xs text-muted-foreground uppercase tracking-[0.15em] mt-1">Founder & Designer</p>
      </div>
    </section>
  );
}

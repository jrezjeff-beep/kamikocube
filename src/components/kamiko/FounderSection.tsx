import { useReveal } from "@/hooks/useReveal";

export function FounderSection() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding kamiko-container reveal">
      <div className="max-w-[640px] text-left">
        <div className="w-20 h-20 mb-6 rounded-full ring-2 ring-border overflow-hidden bg-secondary">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
            alt="Founder portrait"
            className="w-full h-full object-cover"
          />
        </div>

        <blockquote className="italic font-light text-[22px] md:text-[26px] leading-[1.4] text-foreground mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          "I built Kamiko because I kept starting my timer on my phone and ending up on Instagram."
        </blockquote>

        <p className="text-sm text-muted-foreground mb-3">I needed something with no screen, no app, no way to get distracted. Just a physical object that meant one thing: work starts now.</p>

        <p className="text-sm text-muted-foreground mb-6">That's how the Kamiko Cube was born — a single-purpose timer you can hold in your hand. No syncing, no notifications, no updates. Just 25 minutes of uninterrupted focus, every time you flip it.</p>

        <div className="h-px w-12 bg-muted-foreground/40 mb-4" />

        <p className="text-sm font-medium text-foreground tracking-wide">Bill</p>
        <p className="text-xs text-muted-foreground uppercase tracking-[0.15em] mt-1">Founder, Kamiko</p>
      </div>
    </section>
  );
}

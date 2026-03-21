import { useReveal } from "@/hooks/useReveal";

export function FounderSection() {
  const ref = useReveal();

  return (
    <section
      ref={ref}
      className="relative reveal overflow-hidden min-h-[500px] md:min-h-[600px] flex items-center"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=1400&h=800&fit=crop"
          alt="Minimal workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-background/90 via-background/70 to-background/20" />
      </div>

      {/* Text content aligned right */}
      <div className="relative z-10 kamiko-container section-padding w-full flex justify-end">
        <div className="max-w-[520px] text-left">
          <div className="w-16 h-16 mb-6 rounded-full ring-2 ring-border overflow-hidden bg-secondary">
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

          <p className="text-sm font-medium text-[#C4A882] tracking-wide">Bill</p>
          <p className="text-xs text-muted-foreground uppercase tracking-[0.15em] mt-1">Founder, Kamiko</p>
        </div>
      </div>
    </section>
  );
}

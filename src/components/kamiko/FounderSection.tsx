import { useReveal } from "@/hooks/useReveal";

export function FounderSection() {
  const ref = useReveal();

  return (
    <section
      ref={ref}
      className="relative reveal overflow-hidden min-h-[500px] md:min-h-[600px] flex items-end"
    >
      {/* Background image — cube on desk */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=1400&h=800&fit=crop"
          alt="Minimal desk workspace with cube timer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/30 via-background/60 to-background/95" />
      </div>

      {/* Text pinned bottom-right */}
      <div className="relative z-10 kamiko-container w-full flex justify-end pb-12 md:pb-16 px-6 md:px-12">
        <div className="max-w-[480px] text-left">
          <blockquote className="italic font-light text-[20px] md:text-[24px] leading-[1.45] text-foreground mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            "I built Kamiko because I kept starting my timer on my phone and ending up on Instagram."
          </blockquote>

          <p className="text-sm text-muted-foreground mb-3">I needed something with no screen, no app, no way to get distracted. Just a physical object that meant one thing: work starts now.</p>

          <p className="text-sm text-muted-foreground mb-6">That's how the Kamiko Cube was born — a single-purpose timer you can hold in your hand. No syncing, no notifications, no updates. Just 25 minutes of uninterrupted focus, every time you flip it.</p>

          <div className="h-px w-10 bg-[#C4A882]/50 mb-3" />

          <p className="text-sm font-medium text-[#C4A882] tracking-wide">Bill</p>
          <p className="text-xs text-[#C4A882]/70 uppercase tracking-[0.15em] mt-0.5">Founder, Kamiko</p>
        </div>
      </div>
    </section>
  );
}

import { useReveal } from "@/hooks/useReveal";
import studioImg from "@/assets/kamiko-studio.jpg";

export function WhySection() {
  const ref = useReveal();

  return (
    <section className="section-padding" ref={ref as React.RefObject<HTMLElement>}>
      <div className="kamiko-container">
        <div className="grid md:grid-cols-2 gap-0 rounded-xl overflow-hidden border border-border bg-card shadow-[var(--shadow-md)]">
          {/* Image side */}
          <div className="relative min-h-[320px] md:min-h-[480px]">
            <img
              src={studioImg}
              alt="The story behind Kamiko Cube"
              className="absolute inset-0 w-full h-full object-cover" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
          </div>

          {/* Text side */}
          <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-muted-foreground/40" />
              <span className="text-[13px] uppercase tracking-[0.15em] text-muted-foreground">Why It Exists</span>
            </div>
            <h2 className="font-serif text-[28px] leading-[1.15] mb-8 md:text-2xl">
              Your phone was never designed to help you start.
            </h2>

            <div className="space-y-5 text-muted-foreground text-[15px] leading-[1.75]">
              <p>
                ​Every time you pick it up to "quickly check something," you lose 20 minutes. Not because you're lazy — because starting is genuinely hard, and your phone makes it easier to not start.
              </p>
              <p>
                ​Kamiko Cube is a physical interrupt. It gives your brain a clear, tactile signal: this is when work begins.
              </p>
            </div>

            <div className="flex items-start gap-4 mt-8">
              <div className="w-px min-h-full bg-muted-foreground/40 shrink-0" />
              

              
            </div>

            <div className="mt-5 pt-5 border-t border-border">
              <p className="font-serif text-[18px] md:text-[20px] leading-[1.5] text-foreground">
                "The best productivity tool is the one that gets out of your way."
              </p>
              <span className="text-xs text-muted-foreground mt-3 block tracking-wide uppercase">
                — Dwayne, Founder
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>);

}
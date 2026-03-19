import { useReveal } from "@/hooks/useReveal";

export function WhySection() {
  const ref = useReveal();

  return (
    <section className="section-padding kamiko-container" ref={ref as React.RefObject<HTMLElement>}>
      <div className="max-w-2xl mx-auto text-center">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3 block">
          Our Story
        </span>
        <h2 className="font-serif text-[32px] md:text-[44px] leading-[1.15] mb-8">
          Why We Made This
        </h2>
        <div className="space-y-6 text-muted-foreground text-[16px] leading-relaxed text-left md:text-center">
          <p>
            We kept reaching for our phones to set a timer — and then losing 20 minutes to notifications. The tools meant to help us focus were the very things pulling us away.
          </p>
          <p>
            So we built something deliberately simple. No screen. No app. No sync. Just a physical object that turns starting into a single gesture — pick it up, set it down, and work.
          </p>
          <p>
            Kamiko Cube exists because we believe the best productivity tool is the one that gets out of your way.
          </p>
        </div>
      </div>
    </section>
  );
}

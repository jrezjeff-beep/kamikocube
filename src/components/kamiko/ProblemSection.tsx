import { useReveal } from "@/hooks/useReveal";

export function ProblemSection() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding kamiko-container reveal">
      <div className="text-center max-w-[640px] mx-auto">
        <h2 className="font-serif text-[32px] mb-6">Your phone is stealing your focus.</h2>
        <p className="text-muted-foreground mb-4">
          Every time you pick it up to "quickly check something," you lose 20 minutes. Not because you're lazy — because starting is genuinely hard, and your phone makes it easier to not start.
        </p>
        <p className="text-muted-foreground">
          Kamiko Cube is a physical interrupt. It gives your brain a clear, tactile signal: this is when work begins.
        </p>
      </div>
    </section>
  );
}

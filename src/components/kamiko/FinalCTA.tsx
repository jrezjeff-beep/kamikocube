import { useReveal } from "@/hooks/useReveal";

interface Props {
  onBuy: () => void;
}

export function FinalCTA({ onBuy }: Props) {
  const ref = useReveal();

  return (
    <section className="section-padding bg-[hsl(var(--cta-bg))] text-foreground text-center w-full">
      <div className="kamiko-container">
        <h2 className="font-serif text-[40px] mb-2">Stop planning to focus. Start.</h2>
        <p className="opacity-80 mx-auto mb-8 max-w-[65ch]">Kamiko Cube. $35. Free shipping. 30-day money-back guarantee.</p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-8">
          {["Free Shipping", "30-Day Returns", "No App Required", "1-Year Warranty"].map((label) => (
            <span key={label} className="flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-foreground/60 font-medium">
              <svg className="w-3.5 h-3.5 text-foreground/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {label}
            </span>
          ))}
        </div>
        <p ref={ref} className="reveal font-serif italic text-[16px] md:text-[18px] text-[#c9a96e] text-center mb-6">
          Every day you put it off is another day lost to the scroll.
        </p>
        <button
          onClick={onBuy}
          className="bg-foreground text-primary-foreground px-6 py-3 rounded-md text-[15px] font-medium hover:opacity-90 transition-opacity">
          
          Get Your Kamiko Cube
        </button>
      </div>
    </section>);

}
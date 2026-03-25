import { useReveal } from "@/hooks/useReveal";
import heroImg from "@/assets/kamiko-hero.jpg";

interface Props {
  onBuy: () => void;
}

export function PullQuoteSection({ onBuy }: Props) {
  const ref = useReveal();

  return (
    <section ref={ref} className="reveal px-4 md:px-8 py-8 md:py-12">
      <div
        className="relative w-full min-h-[320px] md:min-h-[460px] lg:min-h-[540px] flex items-center justify-center bg-cover bg-center bg-no-repeat rounded-2xl md:rounded-3xl overflow-hidden"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="absolute inset-0 bg-black/55 rounded-2xl md:rounded-3xl" />
        <div className="relative z-10 px-6 py-20 flex flex-col items-center">
          <p className="text-center font-serif italic text-[28px] md:text-[36px] lg:text-[42px] leading-[1.3] max-w-[720px] mx-auto text-white mb-8">
            You already know what you need to do. You just can't start.
          </p>
          <button
            onClick={onBuy}
            className="bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-md text-[13px] font-medium hover:bg-white hover:-translate-y-px transition-all"
            style={{ color: "#1a1a2e" }}
          >
            Start Now — $35
          </button>
        </div>
      </div>
    </section>
  );
}

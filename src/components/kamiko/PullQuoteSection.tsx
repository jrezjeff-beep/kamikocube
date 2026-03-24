import { useReveal } from "@/hooks/useReveal";
import heroImg from "@/assets/kamiko-hero.jpg";

export function PullQuoteSection() {
  const ref = useReveal();

  return (
    <section
      ref={ref}
      className="reveal relative w-full min-h-[380px] md:min-h-[500px] lg:min-h-[600px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative z-10 px-6 py-20">
        <p className="text-center font-serif italic text-[28px] md:text-[36px] lg:text-[42px] leading-[1.3] max-w-[720px] mx-auto text-white">
          You already know what you need to do. You just can't start.
        </p>
      </div>
    </section>
  );
}

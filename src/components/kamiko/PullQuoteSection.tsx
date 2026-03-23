import { useReveal } from "@/hooks/useReveal";

export function PullQuoteSection() {
  const ref = useReveal();

  return (
    <section
      ref={ref}
      className="reveal py-20 md:py-28 px-6"
      style={{ backgroundColor: "#2a2a3e" }}
    >
      <div className="kamiko-container flex items-center justify-center min-h-[120px]">
        <p
          className="text-center text-white font-serif italic text-[28px] md:text-[36px] lg:text-[42px] leading-[1.3] max-w-[720px] mx-auto"
        >
          You already know what you need to do. You just can't start.
        </p>
      </div>
    </section>
  );
}

import { useReveal } from "@/hooks/useReveal";

export function PullQuoteSection() {
  const ref = useReveal();

  return (
    <section
      ref={ref}
      className="reveal py-[100px] md:py-28 px-6"
      style={{ backgroundColor: "#f5f0e8" }}
    >
      <div className="kamiko-container flex items-center justify-center min-h-[120px]">
        <p
          className="text-center font-serif italic text-[28px] md:text-[36px] lg:text-[42px] leading-[1.3] max-w-[720px] mx-auto"
          style={{ color: "#1a1a2e" }}
        >
          You already know what you need to do. You just can't start.
        </p>
      </div>
    </section>
  );
}

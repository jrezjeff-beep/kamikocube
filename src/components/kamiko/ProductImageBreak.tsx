import heroImg from "@/assets/kamiko-hero.jpg";

export function ProductImageBreak() {
  return (
    <section className="w-full">
      <img
        src={heroImg}
        alt="Kamiko Cube"
        className="w-full h-[280px] md:h-[420px] object-cover"
      />
    </section>
  );
}

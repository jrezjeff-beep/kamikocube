import { useReveal } from "@/hooks/useReveal";
import morningImg from "@/assets/kamiko-morning.jpg";
import studioImg from "@/assets/kamiko-studio.jpg";
import remoteImg from "@/assets/kamiko-remote.jpg";

const scenes = [
  { img: morningImg, label: "Morning deep work", span: "md:col-span-2 md:row-span-2" },
  { img: studioImg, label: "Studio session", span: "" },
  { img: remoteImg, label: "Remote office", span: "" },
];

export function HowItWorks() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding reveal">
      <div className="kamiko-container">
        <p className="text-center text-muted-foreground text-[13px] tracking-[0.15em] uppercase mb-4">Built for every workspace</p>
        <h2 className="font-serif text-[32px] md:text-[38px] text-center mb-12">For the desk that takes work seriously.</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-[960px] mx-auto">
          {scenes.map((s) => (
            <div
              key={s.label}
              className={`group relative overflow-hidden rounded-xl ${s.span}`}
            >
              <img
                src={s.img}
                alt={s.label}
                className="w-full h-full object-cover aspect-[4/5] md:aspect-auto md:h-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <p className="absolute bottom-4 left-4 text-[14px] font-medium text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-[15px] text-muted-foreground mt-10 max-w-[55ch] mx-auto">
          Minimal enough to disappear into the desk. Physical enough to actually change your behavior.
        </p>
      </div>
    </section>
  );
}

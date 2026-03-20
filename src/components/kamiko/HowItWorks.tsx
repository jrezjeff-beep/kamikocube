import { useReveal } from "@/hooks/useReveal";
import morningImg from "@/assets/kamiko-morning.jpg";
import studioImg from "@/assets/kamiko-studio.jpg";
import remoteImg from "@/assets/kamiko-remote.jpg";

const scenes = [
  { img: morningImg, label: "Morning deep work", span: "md:col-span-2 md:row-span-2" },
  { img: studioImg, label: "Studio session", span: "" },
  { img: remoteImg, label: "Remote office", span: "" },
];

interface Props {
  onBuy: () => void;
}

export function HowItWorks({ onBuy }: Props) {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding reveal">
      <div className="kamiko-container">
        {/* Lifestyle grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-10 md:mb-14">
          {scenes.map((s) => (
            <div
              key={s.label}
              className={`relative overflow-hidden rounded-lg group ${s.span}`}
            >
              <img
                src={s.img}
                alt={s.label}
                className="w-full h-full object-cover aspect-[4/3] transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute bottom-3 left-4 text-primary-foreground text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Box */}
        <div className="bg-foreground rounded-2xl px-6 py-8 md:px-12 md:py-10 flex flex-col md:flex-row items-center md:items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-serif text-[28px] md:text-[34px] leading-tight text-primary-foreground mb-2">
              Ready to stop planning and start working.
            </h3>
            <p className="text-primary-foreground/70 text-[15px]">
              Kamiko Cube. $30. Free shipping. 30-day returns.
            </p>
          </div>
          <button
            onClick={onBuy}
            className="shrink-0 bg-primary-foreground text-foreground px-8 py-3.5 rounded-lg text-[15px] font-semibold tracking-wide hover:opacity-90 hover:-translate-y-px transition-all whitespace-nowrap"
          >
            GET YOUR KAMIKO CUBE
          </button>
        </div>
      </div>
    </section>
  );
}

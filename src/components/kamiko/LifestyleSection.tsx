import { useReveal } from "@/hooks/useReveal";
import morningImg from "@/assets/kamiko-morning.jpg";
import studioImg from "@/assets/kamiko-studio.jpg";
import remoteImg from "@/assets/kamiko-remote.jpg";

const scenes = [
{ img: morningImg, label: "Morning deep work" },
{ img: studioImg, label: "Studio session" },
{ img: remoteImg, label: "Remote office" }];


export function LifestyleSection() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding kamiko-container reveal">
      <div className="max-w-[640px] mx-auto mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-px bg-muted-foreground" />
          <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">In the Wild</span>
        </div>
        <h2 className="font-serif text-[32px] text-left">For the desk that takes work seriously.</h2>
      </div>
      <div className="grid grid-cols-3 gap-6">
        {scenes.map((s) =>
        <div key={s.label}>
            <img
            src={s.img}
            alt={s.label}
            className="aspect-square object-cover rounded-lg mb-3 w-full" />
          
            <p className="text-sm text-muted-foreground text-center">{s.label}</p>
          </div>
        )}
      </div>
      <p className="text-center text-[15px] text-muted-foreground mt-8 max-w-[65ch] mx-auto">
        Kamiko Cube fits any workspace. Minimal enough to disappear into the desk. Physical enough to actually change your behavior.
      </p>
    </section>);

}
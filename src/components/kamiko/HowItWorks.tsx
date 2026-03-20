import { useReveal } from "@/hooks/useReveal";
import morningImg from "@/assets/kamiko-morning.jpg";
import studioImg from "@/assets/kamiko-studio.jpg";
import remoteImg from "@/assets/kamiko-remote.jpg";

const scenes = [
{ img: morningImg, label: "Morning deep work", span: "md:col-span-2 md:row-span-2" },
{ img: studioImg, label: "Studio session", span: "" },
{ img: remoteImg, label: "Remote office", span: "" }];


export function HowItWorks() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding reveal">
      

























      
    </section>);

}
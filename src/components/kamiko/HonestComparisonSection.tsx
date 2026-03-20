import { useReveal } from "@/hooks/useReveal";
import { Smartphone, Box, XCircle, CheckCircle } from "lucide-react";

const phonePoints = [
  "Starting it means unlocking your phone — and seeing your notifications",
  "The timer runs on the same device as Instagram, iMessage, and YouTube",
  "Requires willpower not to check it every few minutes",
  "Free — but costs you hours every week.",
];

const cubePoints = [
  "One physical motion to start — no unlock, no notifications, no decisions",
  "No app, no Bluetooth, no screen — your phone stays face down",
  "The physical ritual removes the temptation entirely — no willpower needed",
  "$30 once — no subscription, no updates, no battery anxiety.",
];

export function HonestComparisonSection() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding kamiko-container reveal">
      {/* Eyebrow */}
      <div className="max-w-[800px] mx-auto mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8" style={{ background: "#c9a96e" }} />
          <span
            className="text-xs tracking-[0.2em] uppercase font-medium"
            style={{ color: "#c9a96e" }}
          >
            The honest comparison
          </span>
        </div>
        <h2 className="font-serif text-[28px] md:text-[32px] text-left leading-[1.15]">
          Your phone has a timer.{" "}
          <span
            className="italic"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#c9a96e",
            }}
          >
            Here's why it doesn't work.
          </span>
        </h2>
      </div>

      {/* Cards */}
      <div className="max-w-[800px] mx-auto flex flex-col md:flex-row md:items-stretch gap-6 md:gap-0">
        {/* Phone card */}
        <div
          className="flex-1 rounded-2xl p-6 md:p-8"
          style={{ background: "#1a1a2e" }}
        >
          <div className="flex items-center gap-2 mb-6">
            <Smartphone size={16} style={{ color: "rgba(255,255,255,0.5)" }} />
            <span className="text-[11px] tracking-[0.15em] uppercase font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>
              Phone timer
            </span>
          </div>
          <div className="space-y-4">
            {phonePoints.map((point) => (
              <div key={point} className="flex gap-3">
                <XCircle
                  size={18}
                  className="shrink-0 mt-0.5"
                  style={{ color: "#c45c5c" }}
                />
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.9)" }}>
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* VS divider */}
        <div className="flex md:flex-col items-center justify-center py-2 md:py-0 md:px-6">
          <div className="flex-1 h-px md:h-auto md:w-px bg-border" />
          <span className="px-3 md:px-0 md:py-3 text-[11px] tracking-[0.15em] uppercase text-muted-foreground font-medium">
            vs
          </span>
          <div className="flex-1 h-px md:h-auto md:w-px bg-border" />
        </div>

        {/* Kamiko card */}
        <div
          className="flex-1 rounded-2xl p-6 md:p-8 border"
          style={{ background: "#f7f7f5", borderColor: "#e0ddd8" }}
        >
          <div className="flex items-center gap-2 mb-6">
            <Box size={16} style={{ color: "rgba(255,255,255,0.5)" }} />
            <span
              className="text-[11px] tracking-[0.15em] uppercase font-medium"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              Kamiko Cube
            </span>
          </div>
          <div className="space-y-4">
            {cubePoints.map((point) => (
              <div key={point} className="flex gap-3">
                <CheckCircle
                  size={18}
                  className="shrink-0 mt-0.5"
                  style={{ color: "#6fbf73" }}
                />
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.9)" }}
                >
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom quote */}
      <p
        className="text-center text-[15px] md:text-base mt-10 max-w-[50ch] mx-auto text-muted-foreground italic"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        "The timer on your phone doesn't work. Because your phone is the
        problem."
      </p>
    </section>
  );
}

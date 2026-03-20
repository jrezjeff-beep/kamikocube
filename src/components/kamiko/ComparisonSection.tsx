import { useReveal } from "@/hooks/useReveal";

const rows = [
  { feature: "No distractions", kamiko: "✓", app: "✗" },
  { feature: "Physical presence", kamiko: "✓", app: "✗" },
  { feature: "Works without a phone", kamiko: "✓", app: "✗" },
  { feature: "No subscription", kamiko: "✓", app: "often ✗" },
  { feature: "Actually helps you start", kamiko: "✓", app: "rarely" },
];

export function ComparisonSection() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding kamiko-container reveal">
      <div className="text-center max-w-[640px] mx-auto">
        <h2 className="font-serif text-[32px]">Less than a phone stand. More useful than a productivity app.</h2>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto mt-12">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="text-left p-4 font-medium text-muted-foreground border-b border-border">Feature</th>
              <th className="text-left p-4 font-medium text-muted-foreground border-b border-border">Kamiko Cube</th>
              <th className="text-left p-4 font-medium text-muted-foreground border-b border-border">Timer App</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.feature} className={i % 2 === 1 ? "bg-secondary/50" : ""}>
                <td className="p-4 border-b border-border">{r.feature}</td>
                <td className={`p-4 border-b border-border font-bold ${r.kamiko === "✓" ? "text-foreground" : "text-muted-foreground opacity-50"}`}>{r.kamiko}</td>
                <td className={`p-4 border-b border-border ${r.app === "✗" || r.app.includes("✗") ? "text-muted-foreground opacity-50" : "text-muted-foreground"}`}>{r.app}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden mt-10 space-y-3">
        {rows.map((r) => (
          <div key={r.feature} className="bg-card rounded-xl border border-border p-5">
            <div className="text-sm font-medium mb-3">{r.feature}</div>
            <div className="flex justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="font-bold text-foreground">{r.kamiko}</span>
                <span className="text-muted-foreground text-xs">Kamiko</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`${r.app === "✗" || r.app.includes("✗") ? "text-muted-foreground/50" : "text-muted-foreground"}`}>{r.app}</span>
                <span className="text-muted-foreground text-xs">App</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

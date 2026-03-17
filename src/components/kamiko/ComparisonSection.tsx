import { useReveal } from "@/hooks/useReveal";

const rows = [
  { feature: "No distractions", kamiko: "✓", app: "✗", other: "varies" },
  { feature: "Physical presence", kamiko: "✓", app: "✗", other: "✓" },
  { feature: "Works without a phone", kamiko: "✓", app: "✗", other: "✓" },
  { feature: "No subscription", kamiko: "✓", app: "often ✗", other: "✓" },
  { feature: "Actually helps you start", kamiko: "✓", app: "rarely", other: "rarely" },
];

export function ComparisonSection() {
  const ref = useReveal();

  return (
    <section ref={ref} className="section-padding kamiko-container reveal">
      <div className="text-center max-w-[640px] mx-auto">
        <h2 className="font-serif text-[32px]">Less than a phone stand. More useful than a productivity app.</h2>
      </div>
      <div className="overflow-x-auto mt-12">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="text-left p-4 font-medium text-muted-foreground border-b border-border">Feature</th>
              <th className="text-left p-4 font-medium text-muted-foreground border-b border-border">Kamiko Cube</th>
              <th className="text-left p-4 font-medium text-muted-foreground border-b border-border">Timer App</th>
              <th className="text-left p-4 font-medium text-muted-foreground border-b border-border">Other Gadgets</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.feature} className={i % 2 === 1 ? "bg-secondary/50" : ""}>
                <td className="p-4 border-b border-border">{r.feature}</td>
                <td className={`p-4 border-b border-border font-bold ${r.kamiko === "✓" ? "text-foreground" : "text-muted-foreground opacity-50"}`}>{r.kamiko}</td>
                <td className={`p-4 border-b border-border ${r.app === "✗" || r.app.includes("✗") ? "text-muted-foreground opacity-50" : "text-muted-foreground"}`}>{r.app}</td>
                <td className={`p-4 border-b border-border ${r.other === "rarely" ? "text-muted-foreground opacity-50" : "text-muted-foreground"}`}>{r.other}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

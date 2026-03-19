import { useState } from "react";
import { X } from "lucide-react";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  const items = ["Free shipping on all orders", "30-day money-back guarantee"];
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-foreground text-primary-foreground text-[13px] py-2 relative z-[1001] overflow-hidden">
      <div className="animate-ticker flex whitespace-nowrap">
        {repeated.map((text, i) => (
          <span key={i} className="mx-16">{text}</span>
        ))}
      </div>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 transition-opacity bg-foreground pl-4"
        aria-label="Dismiss announcement"
      >
        <X size={16} />
      </button>
    </div>
  );
}

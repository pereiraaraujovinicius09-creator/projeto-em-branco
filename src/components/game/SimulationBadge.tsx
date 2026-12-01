import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

export function SimulationBadge({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-warning/25 bg-warning/10 px-2.5 py-1 text-[10px] font-extrabold tracking-[0.14em] text-warning", className)}>
      <FlaskConical className="size-3" /> SIMULAÇÃO
    </span>
  );
}

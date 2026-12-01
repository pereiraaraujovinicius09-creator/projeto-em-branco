import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function Brand({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/15">
        <ShieldCheck className="size-5" strokeWidth={2.2} />
        <span className="absolute -right-1 -top-1 size-2.5 rounded-full border-2 border-background bg-success" />
      </span>
      {!compact && (
        <span className="font-display leading-none">
          <span className="block text-[13px] font-extrabold tracking-[0.12em] text-foreground">CLUBE CAMPEÃO</span>
          <span className="mt-1 block text-[10px] font-semibold tracking-[0.28em] text-primary">WORLD 2.0</span>
        </span>
      )}
    </div>
  );
}

import type { LucideIcon } from "lucide-react";

export function MetricCard({ icon: Icon, label, value, detail }: { icon: LucideIcon; label: string; value: string; detail: string }) {
  return (
    <article className="surface-panel rounded-2xl p-4 sm:p-5">
      <div className="flex items-center justify-between"><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">{label}</p><span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="size-4" /></span></div>
      <p className="mt-3 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">{value}</p>
      <p className="mt-1 truncate text-[11px] text-muted-foreground">{detail}</p>
    </article>
  );
}

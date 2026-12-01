import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionCard({ title, eyebrow, action, children, className }: { title: string; eyebrow?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("surface-panel rounded-2xl", className)}>
      <header className="flex items-start justify-between gap-3 border-b border-border/70 px-5 py-4">
        <div>
          {eyebrow && <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">{eyebrow}</p>}
          <h2 className="font-display text-sm font-semibold text-foreground">{title}</h2>
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}

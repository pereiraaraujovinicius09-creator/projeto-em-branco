import type { Club } from "@/modules/clubs";
import { cn } from "@/lib/utils";

const sizes = { sm: "size-9 rounded-lg text-[10px]", md: "size-12 rounded-xl text-xs", lg: "size-20 rounded-2xl text-lg" } as const;

export function ClubCrest({ club, size = "md", className }: { club: Club; size?: keyof typeof sizes; className?: string }) {
  return (
    <span
      aria-label={`Escudo fictício do ${club.name}`}
      className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-primary/35 bg-primary/12 font-display font-extrabold tracking-wider text-primary shadow-inner", sizes[size], className)}
    >
      <span className="absolute inset-x-0 top-0 h-1 bg-primary/80" />
      <span className="absolute -bottom-4 -right-3 size-10 rotate-45 border border-primary/20" />
      <span className="relative">{club.initials}</span>
    </span>
  );
}

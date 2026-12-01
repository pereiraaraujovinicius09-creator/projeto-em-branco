import { useMemo, useState } from "react";
import { Search, Users } from "lucide-react";
import { useCareer } from "@/state/use-career";
import { currentClub } from "@/modules/career/selectors";
import { PLAYER_POSITIONS, type PlayerPosition } from "@/modules/players";
import { PageHeader } from "./PageHeader";
import { EmptyState } from "./EmptyState";
import { cn } from "@/lib/utils";

const positionLabels: Record<PlayerPosition, string> = { GOL: "Goleiro", DEF: "Defensor", MEI: "Meio-campo", ATA: "Atacante" };

export function SquadPage() {
  const { career } = useCareer();
  const [position, setPosition] = useState<"TODOS" | PlayerPosition>("TODOS");
  const [query, setQuery] = useState("");
  const players = useMemo(() => {
    if (!career) return [];
    const normalized = query.trim().toLocaleLowerCase("pt-BR");
    return career.world.players.filter((player) => (position === "TODOS" || player.position === position) && (!normalized || player.name.toLocaleLowerCase("pt-BR").includes(normalized))).sort((a, b) => b.rating - a.rating);
  }, [career, position, query]);
  if (!career) return null;
  const club = currentClub(career);
  const available = career.world.players.filter((player) => player.status === "disponivel").length;

  return (
    <>
      <PageHeader eyebrow={`${club.name} · ${career.world.players.length} atletas`} title="Elenco principal" description="Atletas fictícios gerados para esta carreira. Avaliações e condição física são simuladas." action={<div className="rounded-xl border border-border bg-card px-4 py-3 text-xs text-muted-foreground"><span className="font-bold text-success">{available}</span> disponíveis</div>} />
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar por posição">{(["TODOS", ...PLAYER_POSITIONS] as const).map((item) => <button key={item} type="button" aria-pressed={position === item} onClick={() => setPosition(item)} className={cn("h-9 shrink-0 rounded-lg border px-3 text-[11px] font-bold", position === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground")}>{item === "TODOS" ? "Todos" : item}</button>)}</div>
        <label className="relative block sm:w-64"><span className="sr-only">Buscar atleta</span><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar atleta" className="h-10 w-full rounded-xl border border-input bg-card pl-10 pr-3 text-xs text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" /></label>
      </div>
      <section className="surface-panel overflow-hidden rounded-2xl">
        {players.length === 0 ? <EmptyState icon={Users} title="Nenhum atleta encontrado" description="Tente outro nome ou selecione uma posição diferente." /> : <div className="overflow-x-auto"><table className="w-full min-w-[650px] border-collapse"><thead><tr className="border-b border-border bg-secondary/35 text-left text-[9px] uppercase tracking-[0.14em] text-muted-foreground"><th className="px-5 py-3 font-medium">Atleta</th><th className="px-3 py-3 font-medium">Posição</th><th className="px-3 py-3 text-center font-medium">Idade</th><th className="px-3 py-3 text-center font-medium">Forma</th><th className="px-3 py-3 text-center font-medium">Condição</th><th className="px-5 py-3 text-right font-medium">Geral</th></tr></thead><tbody className="divide-y divide-border/50">{players.map((player) => <tr key={player.id} className="hover:bg-secondary/25"><td className="px-5 py-3"><div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-lg bg-secondary font-display text-[11px] font-bold">{player.shirtNumber.toString().padStart(2, "0")}</span><span className="text-xs font-semibold">{player.name}</span></div></td><td className="px-3 py-3"><span className="rounded-md bg-primary/10 px-2 py-1 text-[9px] font-bold text-primary" title={positionLabels[player.position]}>{player.position}</span></td><td className="px-3 py-3 text-center text-xs text-muted-foreground">{player.age}</td><td className="px-3 py-3 text-center text-xs font-semibold">{player.form.toFixed(1)}</td><td className="px-3 py-3 text-center"><span className={cn("inline-flex items-center gap-1.5 text-[10px]", player.status === "disponivel" ? "text-success" : "text-destructive")}><span className={cn("size-1.5 rounded-full", player.status === "disponivel" ? "bg-success" : "bg-destructive")} />{player.status === "disponivel" ? "Disponível" : "Lesionado"}</span></td><td className="px-5 py-3 text-right font-display text-base font-bold text-primary">{player.rating}</td></tr>)}</tbody></table></div>}
      </section>
    </>
  );
}

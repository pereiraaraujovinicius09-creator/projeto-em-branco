import { useMemo, useState } from "react";
import { CalendarDays, Home, Plane } from "lucide-react";
import { useCareer } from "@/state/use-career";
import { careerFixtures, currentClub } from "@/modules/career/selectors";
import type { Fixture } from "@/modules/competitions";
import { formatLongDate } from "@/lib/format";
import { PageHeader } from "./PageHeader";
import { ClubCrest } from "./ClubCrest";
import { EmptyState } from "./EmptyState";
import { cn } from "@/lib/utils";

type Filter = "todos" | "proximos" | "resultados";

function resultLabel(fixture: Fixture, clubId: string): { label: string; className: string } {
  if (fixture.status !== "encerrado" || fixture.homeGoals === null || fixture.awayGoals === null) return { label: "A definir", className: "bg-muted text-muted-foreground" };
  const own = fixture.homeClubId === clubId ? fixture.homeGoals : fixture.awayGoals;
  const opponent = fixture.homeClubId === clubId ? fixture.awayGoals : fixture.homeGoals;
  if (own > opponent) return { label: "Vitória", className: "bg-success/10 text-success" };
  if (own < opponent) return { label: "Derrota", className: "bg-destructive/10 text-destructive" };
  return { label: "Empate", className: "bg-warning/10 text-warning" };
}

export function CalendarPage() {
  const { career } = useCareer();
  const [filter, setFilter] = useState<Filter>("todos");
  const fixtures = useMemo(() => {
    if (!career) return [];
    return careerFixtures(career).filter((fixture) => filter === "todos" || (filter === "proximos" ? fixture.status === "agendado" : fixture.status === "encerrado"));
  }, [career, filter]);
  if (!career) return null;
  const club = currentClub(career);
  const clubs = new Map(career.world.clubs.map((item) => [item.id, item]));

  return (
    <>
      <PageHeader eyebrow="Temporada 2027" title="Calendário" description={`Todos os compromissos do ${club.name} na ${career.world.leagueName}. Datas e resultados simulados.`} />
      <div className="mb-5 inline-flex rounded-xl border border-border bg-card p-1" role="group" aria-label="Filtrar partidas">
        {([{ id: "todos", label: "Todos" }, { id: "proximos", label: "Próximos" }, { id: "resultados", label: "Resultados" }] as const).map((item) => <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)} className={cn("h-9 rounded-lg px-4 text-xs font-semibold transition-colors", filter === item.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>{item.label}</button>)}
      </div>
      <section className="surface-panel overflow-hidden rounded-2xl">
        {fixtures.length === 0 ? <EmptyState icon={CalendarDays} title="Nenhuma partida encontrada" description="Altere o filtro para visualizar outros momentos da temporada simulada." /> : <div className="divide-y divide-border/60">{fixtures.map((fixture) => {
          const opponentId = fixture.homeClubId === club.id ? fixture.awayClubId : fixture.homeClubId;
          const opponent = clubs.get(opponentId);
          if (!opponent) return null;
          const home = fixture.homeClubId === club.id;
          const result = resultLabel(fixture, club.id);
          const ownGoals = home ? fixture.homeGoals : fixture.awayGoals;
          const opponentGoals = home ? fixture.awayGoals : fixture.homeGoals;
          return <article key={fixture.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 p-4 sm:grid-cols-[130px_1fr_auto_auto] sm:gap-5 sm:px-5"><div><p className="text-[10px] font-bold uppercase tracking-wider text-primary">Rodada {fixture.round}</p><p className="mt-1 hidden text-[10px] capitalize text-muted-foreground sm:block">{formatLongDate(fixture.date)}</p><p className="mt-1 text-[10px] text-muted-foreground sm:hidden">{fixture.date.split("-").reverse().slice(0, 2).join("/")}</p></div><div className="flex min-w-0 items-center gap-3"><ClubCrest club={opponent} size="sm" /><div className="min-w-0"><p className="truncate text-xs font-semibold sm:text-sm">{opponent.name}</p><p className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">{home ? <Home className="size-3" /> : <Plane className="size-3" />}{home ? "Em casa" : "Fora de casa"}</p></div></div><div className="text-right">{fixture.status === "encerrado" ? <p className="font-display text-lg font-bold">{ownGoals}<span className="mx-1.5 text-muted-foreground">–</span>{opponentGoals}</p> : <p className="text-xs font-semibold text-muted-foreground">16h00</p>}</div><span className={cn("col-span-3 justify-self-start rounded-full px-2.5 py-1 text-[9px] font-bold sm:col-span-1 sm:justify-self-end", result.className)}>{result.label}</span></article>;
        })}</div>}
      </section>
    </>
  );
}

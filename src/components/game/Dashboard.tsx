import { ArrowDownRight, ArrowUpRight, CalendarDays, ChevronRight, CircleDollarSign, Clock3, Newspaper, Shield, Target, Trophy, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCareer } from "@/state/use-career";
import { careerFixtures, careerStandings, currentClub, nextCareerFixture } from "@/modules/career/selectors";
import { formatGameMoney } from "@/modules/finance";
import { formatCompactNumber, formatLongDate, formatShortDate } from "@/lib/format";
import { ClubCrest } from "./ClubCrest";
import { SectionCard } from "./SectionCard";
import { EmptyState } from "./EmptyState";
import { MetricCard } from "./MetricCard";
import { PageHeader } from "./PageHeader";
import { TextLink } from "./GameLayout";
import { cn } from "@/lib/utils";

function NextMatch() {
  const { career } = useCareer();
  if (!career) return null;
  const fixture = nextCareerFixture(career);
  const club = currentClub(career);
  if (!fixture) {
    return <section className="hero-surface rounded-3xl border border-border"><EmptyState icon={CalendarDays} title="Calendário concluído" description="Não há outra partida agendada nesta temporada simulada." /></section>;
  }
  const opponentId = fixture.homeClubId === club.id ? fixture.awayClubId : fixture.homeClubId;
  const opponent = career.world.clubs.find((item) => item.id === opponentId);
  if (!opponent) return null;
  const atHome = fixture.homeClubId === club.id;

  return (
    <section className="hero-surface fine-grid relative overflow-hidden rounded-3xl border border-primary/20 p-5 sm:p-7">
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary"><span className="size-1.5 animate-pulse rounded-full bg-primary" /> Próxima partida</span>
          <span className="rounded-full border border-border/80 bg-background/30 px-3 py-1 text-[10px] font-semibold text-muted-foreground">Rodada {fixture.round}</span>
        </div>
        <p className="mt-5 text-xs font-medium capitalize text-muted-foreground">{formatLongDate(fixture.date)} · 16h00</p>
        <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
          <div className="flex flex-col items-center text-center"><ClubCrest club={club} size="lg" /><h2 className="mt-3 font-display text-sm font-semibold sm:text-base">{club.shortName}</h2><p className="mt-1 text-[10px] text-muted-foreground">{atHome ? "Mandante" : "Visitante"}</p></div>
          <div className="flex flex-col items-center"><span className="font-display text-xl font-medium text-muted-foreground">VS</span><span className="mt-2 h-px w-8 bg-border" /></div>
          <div className="flex flex-col items-center text-center"><ClubCrest club={opponent} size="lg" /><h2 className="mt-3 font-display text-sm font-semibold sm:text-base">{opponent.shortName}</h2><p className="mt-1 text-[10px] text-muted-foreground">{atHome ? "Visitante" : "Mandante"}</p></div>
        </div>
        <div className="mt-7 flex flex-col gap-3 border-t border-border/60 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground"><Shield className="size-4 text-primary" /><span>{atHome ? career.world.stadium.name : `Estádio ${opponent.initials}`} · {career.world.leagueName}</span></div>
          <Link to="/calendario" className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90">Ver calendário <ChevronRight className="size-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function CareerPanel() {
  const { career, persistence } = useCareer();
  if (!career) return null;
  const club = currentClub(career);
  const standings = careerStandings(career);
  const position = standings.findIndex((row) => row.clubId === club.id) + 1;
  return (
    <section className="surface-panel flex flex-col rounded-3xl p-5 sm:p-6">
      <div className="flex items-center justify-between"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">Panorama da carreira</p><Target className="size-4 text-muted-foreground" /></div>
      <div className="mt-5 flex items-center gap-3"><ClubCrest club={club} /><div className="min-w-0"><h2 className="truncate font-display text-base font-semibold">{club.name}</h2><p className="mt-1 text-xs text-muted-foreground">{career.manager.name} · {career.manager.nationality === "brasil" ? "Brasil" : career.manager.nationality === "inglaterra" ? "Inglaterra" : "Espanha"}</p></div></div>
      <div className="my-5 h-px bg-border/70" />
      <div className="space-y-4">
        <div><div className="flex items-center justify-between text-xs"><span className="text-muted-foreground">Objetivo da diretoria</span><span className="font-semibold text-foreground">Terminar no G4</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.max(18, 100 - (position - 1) * 16)}%` }} /></div><p className="mt-2 text-[10px] text-muted-foreground">Atualmente em {position}º lugar na liga simulada</p></div>
        <div className="grid grid-cols-2 gap-3"><div className="rounded-xl bg-secondary/60 p-3"><p className="text-[10px] text-muted-foreground">Filosofia</p><p className="mt-1 text-xs font-semibold capitalize">{career.manager.philosophy}</p></div><div className="rounded-xl bg-secondary/60 p-3"><p className="text-[10px] text-muted-foreground">Formação</p><p className="mt-1 text-xs font-semibold">{career.world.tactics.formation}</p></div></div>
      </div>
      <div className="mt-auto pt-5"><div className="rounded-xl border border-primary/15 bg-primary/8 p-3 text-[10px] leading-4 text-muted-foreground">{persistence === "local" ? "Carreira salva localmente neste dispositivo." : "Você está na demonstração. Crie uma carreira para salvar neste dispositivo."}</div></div>
    </section>
  );
}

function StandingsCard() {
  const { career } = useCareer();
  if (!career) return null;
  const standings = careerStandings(career);
  const clubs = new Map(career.world.clubs.map((club) => [club.id, club]));
  return (
    <SectionCard title={career.world.leagueName} eyebrow="Classificação" action={<Trophy className="size-4 text-muted-foreground" />}>
      {standings.length === 0 ? <EmptyState icon={Trophy} title="Tabela indisponível" description="Os resultados simulados ainda não foram registrados." /> : <div className="overflow-x-auto px-2 pb-2"><table className="w-full min-w-[430px] border-collapse text-xs"><thead><tr className="text-[9px] uppercase tracking-wider text-muted-foreground"><th className="px-3 py-3 text-left font-medium">Clube</th><th className="px-2 py-3 text-center font-medium">J</th><th className="px-2 py-3 text-center font-medium">V</th><th className="px-2 py-3 text-center font-medium">E</th><th className="px-2 py-3 text-center font-medium">D</th><th className="px-2 py-3 text-center font-medium">SG</th><th className="px-3 py-3 text-right font-medium">PTS</th></tr></thead><tbody>{standings.map((row, index) => { const club = clubs.get(row.clubId); if (!club) return null; const selected = row.clubId === career.clubId; return <tr key={row.clubId} className={cn("border-t border-border/50", selected && "bg-primary/8 text-foreground")}><td className="px-3 py-2.5"><div className="flex items-center gap-2.5"><span className={cn("w-4 text-center text-[10px]", index < 4 ? "font-bold text-primary" : "text-muted-foreground")}>{index + 1}</span><ClubCrest club={club} size="sm" className="size-7 rounded-md text-[8px]" /><span className={cn("truncate font-medium", selected && "font-bold text-primary")}>{club.shortName}</span></div></td><td className="px-2 py-2.5 text-center text-muted-foreground">{row.played}</td><td className="px-2 py-2.5 text-center">{row.wins}</td><td className="px-2 py-2.5 text-center">{row.draws}</td><td className="px-2 py-2.5 text-center">{row.losses}</td><td className="px-2 py-2.5 text-center text-muted-foreground">{row.goalsFor - row.goalsAgainst}</td><td className="px-3 py-2.5 text-right font-display text-sm font-bold">{row.points}</td></tr>; })}</tbody></table></div>}
    </SectionCard>
  );
}

function FixturesCard() {
  const { career } = useCareer();
  if (!career) return null;
  const fixtures = careerFixtures(career).filter((fixture) => fixture.status === "agendado").slice(0, 3);
  const clubs = new Map(career.world.clubs.map((club) => [club.id, club]));
  return (
    <SectionCard title="Próximos compromissos" eyebrow="Agenda" action={<TextLink to="/calendario">Todos</TextLink>}>
      {fixtures.length === 0 ? <EmptyState icon={CalendarDays} title="Nenhum jogo futuro" description="O calendário simulado desta temporada já foi concluído." /> : <div className="divide-y divide-border/60 px-5">{fixtures.map((fixture) => { const opponentId = fixture.homeClubId === career.clubId ? fixture.awayClubId : fixture.homeClubId; const opponent = clubs.get(opponentId); if (!opponent) return null; const home = fixture.homeClubId === career.clubId; return <div key={fixture.id} className="flex items-center gap-3 py-4"><div className="w-12 shrink-0"><p className="text-xs font-bold capitalize text-foreground">{formatShortDate(fixture.date)}</p><p className="mt-1 text-[9px] text-muted-foreground">16h00</p></div><ClubCrest club={opponent} size="sm" /><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{opponent.shortName}</p><p className="mt-1 text-[10px] text-muted-foreground">{home ? "Em casa" : "Fora"} · Rodada {fixture.round}</p></div><span className={cn("rounded-md px-2 py-1 text-[9px] font-bold", home ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>{home ? "CASA" : "FORA"}</span></div>; })}</div>}
    </SectionCard>
  );
}

function SquadCard() {
  const { career } = useCareer();
  if (!career) return null;
  const players = [...career.world.players].sort((a, b) => b.rating - a.rating).slice(0, 5);
  return (
    <SectionCard title="Destaques do elenco" eyebrow="Plantel" action={<TextLink to="/elenco">Ver elenco</TextLink>}>
      {players.length === 0 ? <EmptyState icon={Users} title="Elenco vazio" description="Nenhum atleta simulado está registrado neste clube." /> : <div className="px-5 py-2">{players.map((player) => <div key={player.id} className="flex items-center gap-3 border-b border-border/50 py-3 last:border-0"><span className="flex size-9 items-center justify-center rounded-lg bg-secondary font-display text-[11px] font-bold text-secondary-foreground">{player.shirtNumber.toString().padStart(2, "0")}</span><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{player.name}</p><p className="mt-1 text-[10px] text-muted-foreground">{player.position} · {player.age} anos</p></div><div className="text-right"><p className="font-display text-sm font-bold text-primary">{player.rating}</p><p className="text-[9px] text-muted-foreground">GERAL</p></div></div>)}</div>}
    </SectionCard>
  );
}

function FinanceCard() {
  const { career } = useCareer();
  if (!career) return null;
  const finance = career.world.finance;
  const max = Math.max(...finance.cashflow.map((item) => Math.abs(item.result)), 1);
  return (
    <SectionCard title="Saúde financeira" eyebrow="Moeda fictícia · CC$" action={<TextLink to="/financas">Detalhes</TextLink>}>
      <div className="p-5"><div className="flex items-start justify-between"><div><p className="text-[10px] text-muted-foreground">Saldo disponível</p><p className="mt-1 font-display text-2xl font-bold">{formatGameMoney(finance.balance)}</p></div><span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-1 text-[10px] font-bold text-success"><ArrowUpRight className="size-3" /> {formatGameMoney(finance.monthlyResult)}</span></div><div className="mt-6 flex h-24 items-end gap-2" aria-label="Resultado financeiro dos últimos seis meses">{finance.cashflow.map((item) => <div key={item.month} className="flex flex-1 flex-col items-center gap-2"><div className="flex h-16 w-full items-end justify-center"><div className={cn("w-full max-w-6 rounded-t-sm", item.result >= 0 ? "bg-primary" : "bg-destructive")} style={{ height: `${Math.max(12, Math.abs(item.result) / max * 100)}%` }} /></div><span className="text-[9px] text-muted-foreground">{item.month}</span></div>)}</div><div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4 text-[10px] text-muted-foreground"><span>Orçamento para transferências</span><span className="font-semibold text-foreground">{formatGameMoney(finance.transferBudget)}</span></div></div>
    </SectionCard>
  );
}

function NewsCard() {
  const { career } = useCareer();
  if (!career) return null;
  return (
    <SectionCard title="Últimas notícias" eyebrow="Sala de imprensa" action={<Newspaper className="size-4 text-muted-foreground" />}>
      {career.world.news.length === 0 ? <EmptyState icon={Newspaper} title="Sem notícias" description="Nenhum evento simulado foi publicado até agora." /> : <div className="grid gap-0 md:grid-cols-2 xl:grid-cols-4">{career.world.news.map((item) => <article key={item.id} className="border-b border-border/60 p-5 last:border-0 md:border-r xl:border-b-0"><div className="flex items-center justify-between"><span className="text-[9px] font-bold uppercase tracking-[0.14em] text-primary">{item.category}</span><span className="text-[9px] capitalize text-muted-foreground">{formatShortDate(item.date)}</span></div><h3 className="mt-3 text-xs font-semibold leading-5 text-foreground">{item.title}</h3><p className="mt-2 text-[11px] leading-5 text-muted-foreground">{item.summary}</p></article>)}</div>}
    </SectionCard>
  );
}

export function Dashboard() {
  const { career } = useCareer();
  if (!career) return null;
  const club = currentClub(career);
  const standings = careerStandings(career);
  const position = standings.findIndex((row) => row.clubId === club.id) + 1;
  const averageRating = career.world.players.length ? Math.round(career.world.players.reduce((sum, player) => sum + player.rating, 0) / career.world.players.length) : 0;
  return (
    <>
      <PageHeader eyebrow="Centro de comando" title={`Bem-vindo, ${career.manager.name.split(" ")[0]}`} description={`${club.name} · Temporada ${career.season} · Sua carreira em um mundo inteiramente simulado.`} action={<div className="inline-flex items-center gap-2 self-start rounded-xl border border-border bg-card px-3 py-2 text-[11px] text-muted-foreground sm:self-auto"><Clock3 className="size-4 text-primary" /><span className="capitalize">{formatLongDate(career.currentDate)}</span></div>} />
      <div className="reveal-up grid gap-5 xl:grid-cols-3"><div className="xl:col-span-2"><NextMatch /></div><CareerPanel /></div>
      <div className="reveal-up mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5" style={{ animationDelay: "80ms" }}><MetricCard icon={Trophy} label="Posição" value={`${position}º lugar`} detail={`${standings.find((row) => row.clubId === club.id)?.points ?? 0} pontos na liga`} /><MetricCard icon={CircleDollarSign} label="Caixa" value={formatGameMoney(career.world.finance.balance)} detail="Saldo em moeda fictícia" /><MetricCard icon={Users} label="Força do elenco" value={`${averageRating}`} detail={`${career.world.players.length} atletas simulados`} /><MetricCard icon={ArrowUpRight} label="Torcida" value={`${career.world.supporters.satisfaction}%`} detail={`${formatCompactNumber(career.world.supporters.membership)} sócios fictícios`} /></div>
      <div className="reveal-up mt-5 grid items-start gap-5 xl:grid-cols-5" style={{ animationDelay: "140ms" }}><div className="xl:col-span-3"><StandingsCard /></div><div className="xl:col-span-2"><FixturesCard /></div></div>
      <div className="reveal-up mt-5 grid items-start gap-5 xl:grid-cols-2" style={{ animationDelay: "200ms" }}><SquadCard /><FinanceCard /></div>
      <div className="reveal-up mt-5" style={{ animationDelay: "260ms" }}><NewsCard /></div>
    </>
  );
}

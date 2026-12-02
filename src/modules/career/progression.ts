import type { Career } from "./index";
import { addUtcDays } from "@/modules/core";
import { selectLineup, simulateMatch } from "@/modules/match-engine";
import type { TacticalSetup } from "@/modules/tactics";

export function updateCareerTactics(career: Career, tactics: TacticalSetup): Career {
  selectLineup(career.world.players, career.clubId, tactics);
  return { ...career, world: { ...career.world, tactics: { ...tactics } } };
}

export function advanceRound(career: Career): Career {
  const next = [...career.world.fixtures].filter((f) => f.status === "agendado").sort((a, b) => a.date.localeCompare(b.date))[0];
  if (!next) throw new Error("A temporada está encerrada. Não há outra rodada agendada.");
  if (next.date < career.currentDate) throw new Error("O calendário contém uma partida pendente anterior à data atual.");
  const gapDays = Math.max(0, (Date.parse(`${next.date}T00:00:00Z`) - Date.parse(`${career.currentDate}T00:00:00Z`)) / 86_400_000);
  const preparedPlayers = career.world.players.map((p) => ({ ...p, condition: Math.min(100, (p.condition ?? 100) + gapDays * 4) }));
  const reports = [...(career.matchReports ?? [])];
  const newReports: Array<ReturnType<typeof simulateMatch>> = [];
  const aiTactics = (clubId: string, opponentId: string): TacticalSetup => {
    const own = career.world.clubs.find((c) => c.id === clubId);
    const opponent = career.world.clubs.find((c) => c.id === opponentId);
    if (!own || !opponent) throw new Error("Clube não encontrado no calendário.");
    if (own.reputation + 5 < opponent.reputation) return { philosophy: "defensivo", formation: "5-3-2", pressing: "baixo" };
    if (own.reputation > opponent.reputation + 5) return { philosophy: "ofensivo", formation: "4-3-3", pressing: "alto" };
    return { philosophy: "equilibrado", formation: "4-2-3-1", pressing: "medio" };
  };
  const fixtures = career.world.fixtures.map((fixture) => {
    if (fixture.status === "encerrado" || fixture.date !== next.date) return fixture;
    if (reports.some((r) => r.fixtureId === fixture.id)) throw new Error("Esta partida já possui um relatório.");
    const homeTactics = fixture.homeClubId === career.clubId ? career.world.tactics : aiTactics(fixture.homeClubId, fixture.awayClubId);
    const awayTactics = fixture.awayClubId === career.clubId ? career.world.tactics : aiTactics(fixture.awayClubId, fixture.homeClubId);
    const report = simulateMatch({
      fixtureId: fixture.id, seed: `${career.id}:${career.season}`,
      home: { clubId: fixture.homeClubId, players: preparedPlayers, tactics: homeTactics },
      away: { clubId: fixture.awayClubId, players: preparedPlayers, tactics: awayTactics },
    });
    reports.push(report); newReports.push(report);
    return { ...fixture, status: "encerrado" as const, homeGoals: report.homeGoals, awayGoals: report.awayGoals };
  });
  const participated = new Map(newReports.flatMap((report) => report.players.map((p) => [p.playerId, { stats: p, report }] as const)));
  const players = preparedPlayers.map((p) => {
    const entry = participated.get(p.id);
    if (!entry) return p;
    const { stats, report } = entry;
    const home = p.clubId === report.homeClubId;
    const difference = home ? report.homeGoals - report.awayGoals : report.awayGoals - report.homeGoals;
    const tactics = home ? report.homeTactics : report.awayTactics;
    const fatigue = tactics.pressing === "alto" ? 20 : tactics.pressing === "baixo" ? 12 : 16;
    return {
      ...p, condition: Math.max(0, p.condition - fatigue * stats.minutes / 90),
      morale: Math.max(0, Math.min(100, (p.morale ?? 70) + (difference > 0 ? 4 : difference < 0 ? -4 : 0))),
      form: Number(Math.max(0, Math.min(10, p.form * 0.75 + stats.rating * 0.25)).toFixed(1)),
    };
  });
  const news = newReports.map((report) => {
    const home = career.world.clubs.find((c) => c.id === report.homeClubId);
    const away = career.world.clubs.find((c) => c.id === report.awayClubId);
    return {
      id: `resultado:${report.fixtureId}`, date: next.date, category: "elenco" as const,
      title: `${home?.shortName ?? report.homeClubId} ${report.homeGoals} × ${report.awayGoals} ${away?.shortName ?? report.awayClubId}`,
      summary: `Rodada ${next.round}: ${report.home.shots + report.away.shots} finalizações e ${report.homeGoals + report.awayGoals} gols na partida simulada.`,
    };
  });
  return {
    ...career, currentDate: addUtcDays(next.date, 1), matchReports: reports,
    world: { ...career.world, fixtures, players, news: [...news, ...career.world.news] },
  };
}
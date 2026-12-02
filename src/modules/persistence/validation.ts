import { z } from "zod";
import type { Career } from "@/modules/career";

const amount = z.number().finite();
const count = z.number().int().nonnegative();
const id = z.string().min(1);
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
});
const tactics = z.object({
  philosophy: z.enum(["ofensivo", "equilibrado", "defensivo"]),
  formation: z.enum(["4-3-3", "4-2-3-1", "5-3-2"]), pressing: z.enum(["alto", "medio", "baixo"]),
  lineup: z.array(id).length(11).optional(), cohesion: amount.min(0).max(100).optional(),
});
const teamStats = z.object({ goals: count, shots: count, shotsOnTarget: count, possession: count.max(100), corners: count, fouls: count, yellowCards: count, redCards: count, offsides: count });
const playerStats = z.object({ playerId: id, clubId: id, goals: count, assists: count, shots: count, shotsOnTarget: count, saves: count, yellowCards: count, redCards: count, minutes: count.min(1).max(90), rating: amount.min(1).max(10) });
const reportSchema = z.object({
  engineVersion: z.literal(1), fixtureId: id, seed: id, homeClubId: id, awayClubId: id, homeGoals: count, awayGoals: count,
  home: teamStats, away: teamStats, players: z.array(playerStats).length(22),
  events: z.array(z.object({ minute: count.min(1).max(90), clubId: id, playerId: id, type: z.enum(["gol", "finalizacao", "amarelo", "vermelho"]), assistId: id.optional() })),
  homeTactics: tactics, awayTactics: tactics, playerOfTheMatchId: id,
});
const careerSchema = z.object({
  version: z.literal(1), id, createdAt: id, updatedAt: id, currentDate: date, season: id,
  clubId: id, origin: z.literal("simulado"), dataLabel: z.literal("SIMULAÇÃO"),
  manager: z.object({ name: id, nationality: id, philosophy: z.enum(["ofensivo", "equilibrado", "defensivo"]) }),
  world: z.object({
    origin: z.literal("simulado"), dataLabel: z.literal("SIMULAÇÃO"), leagueName: id,
    countries: z.array(z.object({ id, name: id, code: id, demonym: id })).min(1),
    clubs: z.array(z.object({ id, countryId: id, name: id, shortName: id, initials: id, city: id, stadiumName: id, reputation: amount.min(0).max(100) })).min(2),
    players: z.array(z.object({ id, clubId: id, name: id, shirtNumber: count.min(1), position: z.enum(["GOL", "DEF", "MEI", "ATA"]), age: count.min(14).max(100), rating: amount.min(0).max(100), form: amount.min(0).max(10), status: z.enum(["disponivel", "lesionado"]), condition: amount.min(0).max(100).optional(), morale: amount.min(0).max(100).optional(), technical: z.object({ finishing: amount.min(0).max(100), passing: amount.min(0).max(100), defending: amount.min(0).max(100) }).optional() })),
    fixtures: z.array(z.object({ id, competitionName: id, round: count.min(1), date, homeClubId: id, awayClubId: id, status: z.enum(["agendado", "encerrado"]), homeGoals: count.nullable(), awayGoals: count.nullable() })),
    tactics,
    finance: z.object({ currency: z.literal("CC$"), currencyLabel: id, balance: amount, transferBudget: amount, wageBudget: amount, monthlyResult: amount, revenues: z.array(z.object({ id, label: id, amount })), expenses: z.array(z.object({ id, label: id, amount })), cashflow: z.array(z.object({ month: id, result: amount })) }),
    news: z.array(z.object({ id, date, category: z.enum(["diretoria", "elenco", "torcida", "financeiro"]), title: id, summary: id })),
    stadium: z.object({ name: id, capacity: count, level: count, averageAttendance: count }),
    supporters: z.object({ satisfaction: amount.min(0).max(100), membership: count, trend: z.enum(["alta", "estavel", "baixa"]) }),
  }),
  matchReports: z.array(reportSchema).optional(),
});

export function isCareer(value: unknown): value is Career {
  const parsed = careerSchema.safeParse(value);
  if (!parsed.success) return false;
  const career = parsed.data;
  const { world } = career;
  const clubs = new Set(world.clubs.map((c) => c.id));
  const countries = new Set(world.countries.map((c) => c.id));
  const players = new Map(world.players.map((p) => [p.id, p]));
  const fixtures = new Map(world.fixtures.map((f) => [f.id, f]));
  if (clubs.size !== world.clubs.length || countries.size !== world.countries.length || players.size !== world.players.length || fixtures.size !== world.fixtures.length || !clubs.has(career.clubId) || !countries.has(career.manager.nationality)) return false;
  if (world.clubs.some((c) => !countries.has(c.countryId)) || world.players.some((p) => !clubs.has(p.clubId))) return false;
  if (world.fixtures.some((f) => !clubs.has(f.homeClubId) || !clubs.has(f.awayClubId) || f.homeClubId === f.awayClubId || (f.status === "agendado" ? f.homeGoals !== null || f.awayGoals !== null : f.homeGoals === null || f.awayGoals === null))) return false;
  if (world.tactics.lineup && (new Set(world.tactics.lineup).size !== 11 || world.tactics.lineup.some((pid) => players.get(pid)?.clubId !== career.clubId))) return false;
  const reports = career.matchReports ?? [];
  if (new Set(reports.map((r) => r.fixtureId)).size !== reports.length) return false;
  for (const report of reports) {
    const fixture = fixtures.get(report.fixtureId);
    if (!fixture || fixture.status !== "encerrado" || fixture.homeClubId !== report.homeClubId || fixture.awayClubId !== report.awayClubId || fixture.homeGoals !== report.homeGoals || fixture.awayGoals !== report.awayGoals || report.homeGoals !== report.home.goals || report.awayGoals !== report.away.goals || report.home.possession + report.away.possession !== 100) return false;
    const individuals = new Map(report.players.map((p) => [p.playerId, p]));
    if (individuals.size !== 22 || !individuals.has(report.playerOfTheMatchId)) return false;
    for (const [clubId, stats, setup] of [[report.homeClubId, report.home, report.homeTactics], [report.awayClubId, report.away, report.awayTactics]] as const) {
      const members = report.players.filter((p) => p.clubId === clubId);
      if (members.length !== 11 || !setup.lineup || new Set(setup.lineup).size !== 11 || setup.lineup.some((pid) => individuals.get(pid)?.clubId !== clubId)) return false;
      if (stats.goals > stats.shotsOnTarget || stats.shotsOnTarget > stats.shots || stats.yellowCards + stats.redCards > stats.fouls) return false;
      for (const key of ["goals", "shots", "shotsOnTarget", "yellowCards", "redCards"] as const) {
        if (members.reduce((sum, p) => sum + p[key], 0) !== stats[key]) return false;
      }
      if (report.events.filter((e) => e.clubId === clubId && e.type === "gol").length !== stats.goals) return false;
    }
    for (const p of report.players) {
      if (players.get(p.playerId)?.clubId !== p.clubId || p.goals > p.shotsOnTarget || p.shotsOnTarget > p.shots) return false;
      if (report.events.filter((e) => e.type === "gol" && e.playerId === p.playerId).length !== p.goals || report.events.filter((e) => e.assistId === p.playerId).length !== p.assists) return false;
    }
    for (const e of report.events) {
      const player = individuals.get(e.playerId);
      if (!player || player.clubId !== e.clubId || e.minute > player.minutes || (e.assistId && (e.type !== "gol" || e.assistId === e.playerId || individuals.get(e.assistId)?.clubId !== e.clubId))) return false;
    }
  }
  return true;
}
import { addUtcDays, type EntityId, type ISODate } from "@/modules/core";
import type { Club } from "@/modules/clubs";

export interface Fixture {
  id: EntityId;
  competitionName: string;
  round: number;
  date: ISODate;
  homeClubId: EntityId;
  awayClubId: EntityId;
  status: "agendado" | "encerrado";
  homeGoals: number | null;
  awayGoals: number | null;
}

export interface StandingRow {
  clubId: EntityId;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
}

export function createRoundRobin(clubIds: string[], startDate: ISODate, competitionName: string): Fixture[] {
  if (clubIds.length < 2 || clubIds.length % 2 !== 0) {
    throw new Error("O calendário exige uma quantidade par de pelo menos dois clubes.");
  }

  const rotation = [...clubIds];
  const rounds: Array<Array<[string, string]>> = [];
  const lastIndex = rotation.length - 1;

  for (let round = 0; round < lastIndex; round += 1) {
    const games: Array<[string, string]> = [];
    for (let index = 0; index < rotation.length / 2; index += 1) {
      const first = rotation[index];
      const second = rotation[lastIndex - index];
      if (!first || !second) continue;
      games.push(round % 2 === 0 ? [first, second] : [second, first]);
    }
    rounds.push(games);
    const last = rotation.pop();
    if (last) rotation.splice(1, 0, last);
  }

  const secondLeg = rounds.map((games) => games.map(([home, away]) => [away, home] as [string, string]));
  return [...rounds, ...secondLeg].flatMap((games, roundIndex) =>
    games.map(([homeClubId, awayClubId], gameIndex) => ({
      id: `${competitionName}-${roundIndex + 1}-${gameIndex}`,
      competitionName,
      round: roundIndex + 1,
      date: addUtcDays(startDate, roundIndex * 7),
      homeClubId,
      awayClubId,
      status: "agendado",
      homeGoals: null,
      awayGoals: null,
    })),
  );
}

export function computeStandings(fixtures: Fixture[], clubs: Club[]): StandingRow[] {
  const rows = new Map<string, StandingRow>(
    clubs.map((club) => [
      club.id,
      { clubId: club.id, played: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, points: 0 },
    ]),
  );

  for (const fixture of fixtures) {
    if (fixture.status !== "encerrado" || fixture.homeGoals === null || fixture.awayGoals === null) continue;
    const home = rows.get(fixture.homeClubId);
    const away = rows.get(fixture.awayClubId);
    if (!home || !away) continue;

    home.played += 1;
    away.played += 1;
    home.goalsFor += fixture.homeGoals;
    home.goalsAgainst += fixture.awayGoals;
    away.goalsFor += fixture.awayGoals;
    away.goalsAgainst += fixture.homeGoals;

    if (fixture.homeGoals > fixture.awayGoals) {
      home.wins += 1;
      home.points += 3;
      away.losses += 1;
    } else if (fixture.awayGoals > fixture.homeGoals) {
      away.wins += 1;
      away.points += 3;
      home.losses += 1;
    } else {
      home.draws += 1;
      away.draws += 1;
      home.points += 1;
      away.points += 1;
    }
  }

  const clubNames = new Map(clubs.map((club) => [club.id, club.name]));
  return [...rows.values()].sort(
    (a, b) =>
      b.points - a.points ||
      b.wins - a.wins ||
      b.goalsFor - b.goalsAgainst - (a.goalsFor - a.goalsAgainst) ||
      b.goalsFor - a.goalsFor ||
      (clubNames.get(a.clubId) ?? "").localeCompare(clubNames.get(b.clubId) ?? ""),
  );
}

export function clubFixtures(fixtures: Fixture[], clubId: string): Fixture[] {
  return fixtures
    .filter((fixture) => fixture.homeClubId === clubId || fixture.awayClubId === clubId)
    .sort((a, b) => a.date.localeCompare(b.date));
}

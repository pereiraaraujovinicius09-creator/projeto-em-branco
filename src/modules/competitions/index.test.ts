import { describe, expect, it } from "vitest";
import { computeStandings, createRoundRobin, type Fixture } from "./index";
import type { Club } from "@/modules/clubs";

const clubs: Club[] = [
  { id: "a", countryId: "x", name: "Clube A", shortName: "A", initials: "CLA", city: "A", stadiumName: "A", reputation: 70 },
  { id: "b", countryId: "x", name: "Clube B", shortName: "B", initials: "CLB", city: "B", stadiumName: "B", reputation: 70 },
];

function fixture(patch: Partial<Fixture>): Fixture {
  return { id: "game", competitionName: "Liga teste", round: 1, date: "2027-01-10", homeClubId: "a", awayClubId: "b", status: "encerrado", homeGoals: 0, awayGoals: 0, ...patch };
}

describe("competições", () => {
  it("atribui três pontos ao vencedor e registra os gols", () => {
    const table = computeStandings([fixture({ homeGoals: 3, awayGoals: 1 })], clubs);
    expect(table[0]).toMatchObject({ clubId: "a", played: 1, wins: 1, points: 3, goalsFor: 3, goalsAgainst: 1 });
    expect(table[1]).toMatchObject({ clubId: "b", played: 1, losses: 1, points: 0 });
  });

  it("ignora partidas ainda não disputadas", () => {
    const table = computeStandings([fixture({ status: "agendado", homeGoals: null, awayGoals: null })], clubs);
    expect(table.every((row) => row.played === 0 && row.points === 0)).toBe(true);
  });

  it("gera turno e returno para seis clubes", () => {
    const fixtures = createRoundRobin(["a", "b", "c", "d", "e", "f"], "2027-01-10", "Liga teste");
    expect(fixtures).toHaveLength(30);
    expect(fixtures.filter((item) => item.homeClubId === "a" || item.awayClubId === "a")).toHaveLength(10);
  });
});

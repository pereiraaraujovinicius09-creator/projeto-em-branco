import type { Career } from "./index";
import { computeStandings, type Fixture, type StandingRow } from "@/modules/competitions";
import type { Club } from "@/modules/clubs";

export function currentClub(career: Career): Club {
  const club = career.world.clubs.find((item) => item.id === career.clubId);
  if (!club) throw new Error("O clube da carreira não existe no mundo simulado.");
  return club;
}

export function leagueClubs(career: Career): Club[] {
  const club = currentClub(career);
  return career.world.clubs.filter((item) => item.countryId === club.countryId);
}

export function careerStandings(career: Career): StandingRow[] {
  return computeStandings(career.world.fixtures, leagueClubs(career));
}

export function careerFixtures(career: Career): Fixture[] {
  return career.world.fixtures
    .filter((fixture) => fixture.homeClubId === career.clubId || fixture.awayClubId === career.clubId)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function nextCareerFixture(career: Career): Fixture | undefined {
  return careerFixtures(career).find((fixture) => fixture.status === "agendado");
}

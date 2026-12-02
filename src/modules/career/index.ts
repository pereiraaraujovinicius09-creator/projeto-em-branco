import type { EntityId, ISODate, SimulatedDataset } from "@/modules/core";
import type { Country } from "@/modules/countries";
import type { Club } from "@/modules/clubs";
import { PHILOSOPHIES, type Philosophy } from "@/modules/tactics";
import type { WorldState } from "@/modules/world";
import type { MatchReport } from "@/modules/match-engine/types";

export interface CareerInput {
  managerName: string;
  nationality: string;
  philosophy: Philosophy;
  countryId: string;
  clubId: string;
  age?: number | undefined;
  avatar?: string | undefined;
  experience?: string | undefined;
  qualification?: string | undefined;
  managementStyle?: string | undefined;
}

export interface ManagerProfile {
  name: string;
  nationality: string;
  philosophy: Philosophy;
  age: number;
  avatar: string;
  experience: string;
  qualification: string;
  managementStyle: string;
  reputation: number;
  contractYears: number;
  careerHistory: string[];
}

export interface Career extends SimulatedDataset {
  version: 1;
  id: EntityId;
  createdAt: string;
  updatedAt: string;
  currentDate: ISODate;
  season: string;
  manager: ManagerProfile;
  clubId: EntityId;
  world: WorldState;
  matchReports?: MatchReport[];
}

export type CareerField = keyof CareerInput;
export type CareerErrors = Partial<Record<CareerField, string>>;

export function validateCareerInput(input: CareerInput, countries: Country[], clubs: Club[]): CareerErrors {
  const errors: CareerErrors = {};
  const managerName = input.managerName.trim();
  if (managerName.length < 2 || managerName.length > 40) {
    errors.managerName = "Use um nome entre 2 e 40 caracteres.";
  }
  if (!countries.some((country) => country.id === input.nationality)) {
    errors.nationality = "Selecione uma nacionalidade válida.";
  }
  if (!PHILOSOPHIES.includes(input.philosophy)) {
    errors.philosophy = "Selecione uma filosofia de jogo.";
  }
  if (!countries.some((country) => country.id === input.countryId)) {
    errors.countryId = "Selecione um país válido.";
  }
  const club = clubs.find((item) => item.id === input.clubId);
  if (!club) {
    errors.clubId = "Selecione um clube para começar.";
  } else if (club.countryId !== input.countryId) {
    errors.clubId = "O clube escolhido não pertence ao país selecionado.";
  }
  return errors;
}

export function createCareer(
  input: CareerInput,
  world: WorldState,
  metadata: { id: string; createdAt: string },
): Career {
  const errors = validateCareerInput(input, world.countries, world.clubs);
  if (Object.keys(errors).length > 0) {
    throw new Error("Os dados da carreira são inválidos.");
  }

  return {
    version: 1,
    id: metadata.id,
    createdAt: metadata.createdAt,
    updatedAt: metadata.createdAt,
    currentDate: "2027-02-15",
    season: "2027",
    origin: "simulado",
    dataLabel: "SIMULAÇÃO",
    manager: {
      name: input.managerName.trim(),
      nationality: input.nationality,
      philosophy: input.philosophy,
      age: input.age ?? 35,
      avatar: input.avatar ?? "🧑‍💼",
      experience: input.experience ?? "Ex-jogador",
      qualification: input.qualification ?? "Licença nacional",
      managementStyle: input.managementStyle ?? "Líder de vestiário",
      reputation: 50,
      contractYears: 2,
      careerHistory: [],
    },
    clubId: input.clubId,
    world,
  };
}

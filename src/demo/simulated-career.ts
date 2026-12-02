import { createCareer, validateCareerInput, type Career, type CareerInput } from "@/modules/career";
import { createSimulatedWorld } from "./simulated-world";
import { SIMULATED_CLUBS, SIMULATED_COUNTRIES } from "./catalog";
import { preparePlayableCareer } from "./playable-career";

export const DEFAULT_CAREER_INPUT: CareerInput = {
  managerName: "Rafael Costa",
  nationality: "brasil",
  philosophy: "equilibrado",
  countryId: "brasil",
  clubId: "atletico-vale",
};

export function createSimulatedCareer(
  input: CareerInput,
  metadata: { id: string; createdAt: string } = { id: crypto.randomUUID(), createdAt: new Date().toISOString() },
): Career {
  const errors = validateCareerInput(input, SIMULATED_COUNTRIES, SIMULATED_CLUBS);
  if (Object.keys(errors).length > 0) throw new Error("Revise os dados da nova carreira.");
  return preparePlayableCareer(createCareer(input, createSimulatedWorld(input), metadata));
}

export function createDemoCareer(): Career {
  return createSimulatedCareer(DEFAULT_CAREER_INPUT);
}

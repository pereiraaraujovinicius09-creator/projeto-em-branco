import { describe, expect, it } from "vitest";
import { createSimulatedCareer, DEFAULT_CAREER_INPUT } from "@/demo/simulated-career";
import { validateCareerInput } from "./index";
import { SIMULATED_CLUBS, SIMULATED_COUNTRIES } from "@/demo/catalog";

const metadata = { id: "career-test", createdAt: "2026-12-01T00:00:00.000Z" };

describe("criação de carreira", () => {
  it("exige nome do treinador entre 2 e 40 caracteres", () => {
    const errors = validateCareerInput({ ...DEFAULT_CAREER_INPUT, managerName: "A" }, SIMULATED_COUNTRIES, SIMULATED_CLUBS);
    expect(errors.managerName).toBe("Use um nome entre 2 e 40 caracteres.");
  });

  it("impede selecionar um clube de outro país", () => {
    const errors = validateCareerInput({ ...DEFAULT_CAREER_INPUT, countryId: "espanha" }, SIMULATED_COUNTRIES, SIMULATED_CLUBS);
    expect(errors.clubId).toBe("O clube escolhido não pertence ao país selecionado.");
  });

  it("cria uma carreira local totalmente identificada como simulada", () => {
    const career = createSimulatedCareer({ ...DEFAULT_CAREER_INPUT, managerName: "  Marina Rocha  ", philosophy: "ofensivo" }, metadata);
    expect(career.manager.name).toBe("Marina Rocha");
    expect(career.clubId).toBe("atletico-vale");
    expect(career.origin).toBe("simulado");
    expect(career.world.origin).toBe("simulado");
    expect(career.world.tactics.formation).toBe("4-3-3");
    expect(career.world.finance.currency).toBe("CC$");
  });

  it("gera o mesmo mundo para as mesmas escolhas", () => {
    const first = createSimulatedCareer(DEFAULT_CAREER_INPUT, metadata);
    const second = createSimulatedCareer(DEFAULT_CAREER_INPUT, metadata);
    expect(first.world.fixtures).toEqual(second.world.fixtures);
    expect(first.world.players).toEqual(second.world.players);
  });
});

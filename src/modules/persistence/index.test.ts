import { describe, expect, it } from "vitest";
import { createSimulatedCareer, DEFAULT_CAREER_INPUT } from "@/demo/simulated-career";
import { CAREER_STORAGE_KEY, CareerStorageError, LocalCareerRepository, type StorageLike } from "./index";

class MemoryStorage implements StorageLike {
  private values = new Map<string, string>();
  getItem(key: string) { return this.values.get(key) ?? null; }
  setItem(key: string, value: string) { this.values.set(key, value); }
  removeItem(key: string) { this.values.delete(key); }
}

const career = createSimulatedCareer(DEFAULT_CAREER_INPUT, { id: "local-career", createdAt: "2026-12-01T00:00:00.000Z" });

describe("persistência local versionada", () => {
  it("salva e recupera o snapshot completo", async () => {
    const storage = new MemoryStorage();
    const repository = new LocalCareerRepository(storage, () => new Date("2026-12-01T01:00:00.000Z"));
    await repository.save(career);
    await expect(repository.load()).resolves.toEqual(career);
    expect(storage.getItem(CAREER_STORAGE_KEY)).toContain('"version":1');
  });

  it("retorna vazio quando ainda não existe carreira", async () => {
    await expect(new LocalCareerRepository(new MemoryStorage()).load()).resolves.toBeNull();
  });

  it("rejeita conteúdo corrompido sem apagar o dado", async () => {
    const storage = new MemoryStorage();
    storage.setItem(CAREER_STORAGE_KEY, "json inválido");
    const repository = new LocalCareerRepository(storage);
    await expect(repository.load()).rejects.toBeInstanceOf(CareerStorageError);
    expect(storage.getItem(CAREER_STORAGE_KEY)).toBe("json inválido");
  });

  it("rejeita envelopes de outra versão", async () => {
    const storage = new MemoryStorage();
    storage.setItem(CAREER_STORAGE_KEY, JSON.stringify({ version: 99, career }));
    await expect(new LocalCareerRepository(storage).load()).rejects.toThrow("formato incompatível");
  });

  it("limpa somente a chave da carreira", async () => {
    const storage = new MemoryStorage();
    storage.setItem("outra-chave", "preservada");
    const repository = new LocalCareerRepository(storage);
    await repository.save(career);
    await repository.clear();
    expect(storage.getItem(CAREER_STORAGE_KEY)).toBeNull();
    expect(storage.getItem("outra-chave")).toBe("preservada");
  });
});

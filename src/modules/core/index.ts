export const DATA_ORIGINS = ["oficial", "pesquisado", "estimado", "simulado"] as const;

export type DataOrigin = (typeof DATA_ORIGINS)[number];
export type EntityId = string;
export type ISODate = string;

export interface SimulatedDataset {
  readonly origin: "simulado";
  readonly dataLabel: "SIMULAÇÃO";
}

/** PRNG determinístico adaptado da regra pura do repositório legado auditado. */
export function createSeededRandom(seed: string): () => number {
  let value = 2166136261;
  for (const character of seed) {
    value = Math.imul(value ^ character.charCodeAt(0), 16777619) >>> 0;
  }
  return () => {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function addUtcDays(date: ISODate, days: number): ISODate {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

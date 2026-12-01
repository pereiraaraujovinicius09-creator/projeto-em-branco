import type { Career } from "@/modules/career";

export const CAREER_SAVE_VERSION = 1;
export const CAREER_STORAGE_KEY = "clube-campeao:career:v1";

export interface CareerEnvelope {
  version: typeof CAREER_SAVE_VERSION;
  savedAt: string;
  career: Career;
}

export interface CareerRepository {
  load(): Promise<Career | null>;
  save(career: Career): Promise<void>;
  clear(): Promise<void>;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export class CareerStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CareerStorageError";
  }
}

function isCareer(value: unknown): value is Career {
  if (!value || typeof value !== "object") return false;
  const career = value as Partial<Career>;
  return (
    career.version === 1 &&
    typeof career.id === "string" &&
    typeof career.currentDate === "string" &&
    typeof career.clubId === "string" &&
    career.origin === "simulado" &&
    typeof career.manager?.name === "string" &&
    Array.isArray(career.world?.clubs) &&
    Array.isArray(career.world?.players) &&
    Array.isArray(career.world?.fixtures)
  );
}

export class LocalCareerRepository implements CareerRepository {
  private readonly storage: StorageLike | null;
  private readonly now: () => Date;

  constructor(storage: StorageLike | null = null, now: () => Date = () => new Date()) {
    this.storage = storage;
    this.now = now;
  }

  private resolveStorage(): StorageLike {
    if (this.storage) return this.storage;
    if (typeof window === "undefined" || !window.localStorage) {
      throw new CareerStorageError("O armazenamento local não está disponível.");
    }
    return window.localStorage;
  }

  async load(): Promise<Career | null> {
    const raw = this.resolveStorage().getItem(CAREER_STORAGE_KEY);
    if (!raw) return null;
    try {
      const envelope = JSON.parse(raw) as Partial<CareerEnvelope>;
      if (envelope.version !== CAREER_SAVE_VERSION || !isCareer(envelope.career)) {
        throw new CareerStorageError("A carreira local tem um formato incompatível.");
      }
      return envelope.career;
    } catch (error) {
      if (error instanceof CareerStorageError) throw error;
      throw new CareerStorageError("Não foi possível ler a carreira local.");
    }
  }

  async save(career: Career): Promise<void> {
    if (!isCareer(career)) throw new CareerStorageError("A carreira não pode ser salva: dados inválidos.");
    const envelope: CareerEnvelope = {
      version: CAREER_SAVE_VERSION,
      savedAt: this.now().toISOString(),
      career: structuredClone(career),
    };
    try {
      this.resolveStorage().setItem(CAREER_STORAGE_KEY, JSON.stringify(envelope));
    } catch {
      throw new CareerStorageError("Não foi possível salvar neste dispositivo.");
    }
  }

  async clear(): Promise<void> {
    try {
      this.resolveStorage().removeItem(CAREER_STORAGE_KEY);
    } catch {
      throw new CareerStorageError("Não foi possível remover a carreira local.");
    }
  }
}

export const browserCareerRepository = new LocalCareerRepository();

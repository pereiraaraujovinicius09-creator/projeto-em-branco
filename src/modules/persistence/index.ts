import type { Career } from "@/modules/career";
import { isCareer } from "./validation";

export const CAREER_SAVE_VERSION = 1;
export const CAREER_STORAGE_KEY = "clube-campeao:career:v1";
export const CAREER_SLOTS_KEY = "clube-campeao:slots:v1";
export const CAREER_BACKUP_KEY = "clube-campeao:backup:v1";

export interface CareerEnvelope {
  version: typeof CAREER_SAVE_VERSION;
  savedAt: string;
  career: Career;
}

export interface CareerRepository {
  load(id?: string): Promise<Career | null>;
  list(): Promise<Career[]>;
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

function parseEnvelope(raw: string): CareerEnvelope {
  try {
    const envelope = JSON.parse(raw) as Partial<CareerEnvelope>;
    if (envelope.version !== CAREER_SAVE_VERSION || !isCareer(envelope.career) || typeof envelope.savedAt !== "string") throw new CareerStorageError("A carreira local tem um formato incompatível.");
    return { version: CAREER_SAVE_VERSION, savedAt: envelope.savedAt, career: envelope.career };
  } catch (error) {
    if (error instanceof CareerStorageError) throw error;
    throw new CareerStorageError("Não foi possível ler a carreira local.");
  }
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

  private readSlots(): Record<string, string> {
    const raw = this.resolveStorage().getItem(CAREER_SLOTS_KEY);
    if (!raw) return {};
    try {
      const value: unknown = JSON.parse(raw);
      if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
      const result: Record<string, string> = {};
      for (const [key, entry] of Object.entries(value)) {
        if (typeof entry !== "string" || parseEnvelope(entry).career.id !== key) throw new Error();
        result[key] = entry;
      }
      return result;
    } catch {
      throw new CareerStorageError("Os espaços de save não puderam ser lidos; nenhum foi apagado.");
    }
  }

  async list(): Promise<Career[]> {
    const saved = Object.values(this.readSlots()).map((raw) => parseEnvelope(raw).career);
    const current = await this.load();
    return current ? [current, ...saved.filter((c) => c.id !== current.id)] : saved;
  }

  async load(id?: string): Promise<Career | null> {
    const raw = this.resolveStorage().getItem(CAREER_STORAGE_KEY);
    const current = raw ? parseEnvelope(raw).career : null;
    if (!id || current?.id === id) return current;
    const slot = this.readSlots()[id];
    return slot ? parseEnvelope(slot).career : null;
  }

  async save(career: Career): Promise<void> {
    if (!isCareer(career)) throw new CareerStorageError("A carreira não pode ser salva: dados inválidos.");
    const envelope: CareerEnvelope = {
      version: CAREER_SAVE_VERSION,
      savedAt: this.now().toISOString(),
      career: structuredClone(career),
    };
    const storage = this.resolveStorage();
    const previous = storage.getItem(CAREER_STORAGE_KEY);
    const slots = this.readSlots();
    // Never overwrite unreadable saves, including while a demonstration is open.
    if (previous) slots[parseEnvelope(previous).career.id] = previous;
    try {
      if (previous) {
        storage.setItem(CAREER_SLOTS_KEY, JSON.stringify(slots));
        storage.setItem(CAREER_BACKUP_KEY, previous);
      }
      storage.setItem(CAREER_STORAGE_KEY, JSON.stringify(envelope));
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

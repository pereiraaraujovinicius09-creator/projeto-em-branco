import { createContext } from "react";
import type { Career, CareerInput } from "@/modules/career";

export type CareerStatus = "loading" | "ready" | "saving";
export type CareerPersistence = "demonstracao" | "local";

export interface CareerContextValue {
  career: Career | null;
  status: CareerStatus;
  persistence: CareerPersistence;
  error: string | null;
  startCareer: (input: CareerInput) => Promise<void>;
  dismissError: () => void;
}

export const CareerContext = createContext<CareerContextValue | null>(null);

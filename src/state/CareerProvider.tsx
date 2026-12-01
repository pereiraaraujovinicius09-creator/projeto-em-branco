import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { createDemoCareer, createSimulatedCareer } from "@/demo/simulated-career";
import type { Career, CareerInput } from "@/modules/career";
import { browserCareerRepository } from "@/modules/persistence";
import { CareerContext, type CareerContextValue, type CareerPersistence, type CareerStatus } from "./career-context";

export function CareerProvider({ children }: { children: ReactNode }) {
  const [career, setCareer] = useState<Career | null>(null);
  const [status, setStatus] = useState<CareerStatus>("loading");
  const [persistence, setPersistence] = useState<CareerPersistence>("demonstracao");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadCareer() {
      try {
        const savedCareer = await browserCareerRepository.load();
        if (!active) return;
        setCareer(savedCareer ?? createDemoCareer());
        setPersistence(savedCareer ? "local" : "demonstracao");
      } catch {
        if (!active) return;
        setCareer(createDemoCareer());
        setPersistence("demonstracao");
        setError("A carreira salva não pôde ser lida. A demonstração foi aberta sem apagar o arquivo local.");
      } finally {
        if (active) setStatus("ready");
      }
    }
    void loadCareer();
    return () => {
      active = false;
    };
  }, []);

  const startCareer = useCallback(async (input: CareerInput) => {
    setStatus("saving");
    setError(null);
    try {
      const nextCareer = createSimulatedCareer(input);
      await browserCareerRepository.save(nextCareer);
      setCareer(nextCareer);
      setPersistence("local");
      setStatus("ready");
    } catch (cause) {
      setStatus("ready");
      const message = cause instanceof Error ? cause.message : "Não foi possível criar a carreira.";
      setError(message);
      throw cause;
    }
  }, []);

  const value = useMemo<CareerContextValue>(
    () => ({ career, status, persistence, error, startCareer, dismissError: () => setError(null) }),
    [career, status, persistence, error, startCareer],
  );

  return <CareerContext.Provider value={value}>{children}</CareerContext.Provider>;
}

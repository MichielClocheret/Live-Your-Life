import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePlayer } from "./PlayerContext";
import { getCharacterPlayer } from "../services/playerService";

const API_BASE = "http://localhost:5134";

type Phase2State = {
  jobRoll: number | null;

  jobName: string;
  grossSalary: number;
  netSalary: number;

  personaName: string;
  degree: string;

  rollJob: () => Promise<void>;
  resetPhase2: () => void;

  isLoading: boolean;
  error: string | null;
};

const Ctx = createContext<Phase2State | null>(null);

type ProviderProps = {
  children: React.ReactNode;
};

export const Phase2Provider = ({ children }: ProviderProps) => {
  const { playerId } = usePlayer();

  const [jobRoll, setJobRoll] = useState<number | null>(null);
  const [personaName, setPersonaName] = useState("");
  const [degree, setDegree] = useState("");
  const [jobName, setJobName] = useState("");
  const [grossSalary, setGrossSalary] = useState(0);
  const [netSalary, setNetSalary] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load previously rolled job from DB when playerId is available
  useEffect(() => {
    if (!playerId) return;
    getCharacterPlayer(playerId)
      .then((data) => {
        if (!data) return;
        setPersonaName(data.name ?? "");
        setDegree(data.degree ?? "");
        if (data.job) {
          setJobName(data.job);
          setGrossSalary(Number(data.f1GrossMonthly ?? 0));
          setNetSalary(Number(data.f1NetMonthly ?? 0));
          setJobRoll(1); // sentinel: already rolled, prevents re-rolling
        }
      })
      .catch((err) => console.error('[Phase2] Failed to load job from DB:', err));
  }, [playerId]);

  const rollJob = useCallback(async () => {
    if (jobRoll !== null) return;

    if (!playerId) {
      setError("Geen speler-ID gevonden. Meld je opnieuw aan.");
      return;
    }

    const roll = Math.floor(Math.random() * 6) + 1;

    setIsLoading(true);
    setError(null);

    try {
      const assignRes = await fetch(
        `${API_BASE}/api/dice/assignjob/${playerId}/${roll}`,
        { method: "POST" }
      );
      if (!assignRes.ok) throw new Error(`Taak toewijzen mislukt (${assignRes.status})`);

      const data = await getCharacterPlayer(playerId);
      if (!data) throw new Error("Gegevens ophalen mislukt");

      setPersonaName(data.name ?? "");
      setDegree(data.degree ?? "");
      setJobName(data.job ?? "");
      setGrossSalary(Number(data.f1GrossMonthly ?? 0));
      setNetSalary(Number(data.f1NetMonthly ?? 0));
      setJobRoll(roll);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Onbekende fout");
    } finally {
      setIsLoading(false);
    }
  }, [jobRoll, playerId]);

  const resetPhase2 = () => {
    setJobRoll(null);
    setPersonaName("");
    setDegree("");
    setJobName("");
    setGrossSalary(0);
    setNetSalary(0);
    setError(null);
  };

  const value: Phase2State = useMemo(
    () => ({
      jobRoll,
      jobName,
      grossSalary,
      netSalary,
      personaName,
      degree,
      rollJob,
      resetPhase2,
      isLoading,
      error,
    }),
    [jobRoll, jobName, grossSalary, netSalary, personaName, degree, isLoading, error, rollJob]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const usePhase2 = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePhase2 must be used inside Phase2Provider");
  return ctx;
};

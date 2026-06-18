import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLobby } from "./LobbyContext";
import { useGame } from "./GameContext";
import { usePlayer } from "./PlayerContext";
import { getPlayerById, updatePhase3Rolls } from "../services/playerService";

type Phase3State = {
  partnerRoll: number | null;
  kidsRoll: number | null;

  hasPartner: boolean;
  partnerSalary: number;
  partnerSupportParents: number;
  kidsCount: 0 | 1 | 2 | 3;

  rollPartner: () => void;
  rollKids: () => void;
  resetPhase3: () => void;
};

const partnerTable: Record<number, { hasPartner: boolean; salary: number; support: number }> = {
  1: { hasPartner: false, salary: 0,    support: 0 },
  2: { hasPartner: true,  salary: 1900, support: 45000 },
  3: { hasPartner: true,  salary: 2250, support: 70000 },
  4: { hasPartner: true,  salary: 2560, support: 65000 },
  5: { hasPartner: true,  salary: 2720, support: 75000 },
  6: { hasPartner: true,  salary: 2900, support: 55000 },
};

const kidsFromRoll = (r: number): 0 | 1 | 2 | 3 => {
  if (r === 1) return 0;
  if (r === 2 || r === 3) return 1;
  if (r === 4 || r === 5) return 2;
  return 3;
};

// Reconstruct a valid roll number that produces the given kids count
const rollFromKids = (k: number): number => {
  if (k <= 0) return 1;
  if (k === 1) return 2;
  if (k === 2) return 4;
  return 6;
};

// Reconstruct a valid roll number from the saved support amount (each value is unique)
const rollFromSupport = (support: number): number => {
  const entry = Object.entries(partnerTable).find(([, v]) => v.support === support);
  return entry ? Number(entry[0]) : 1;
};

const Ctx = createContext<Phase3State | null>(null);

export const Phase3Provider = ({ children }: { children: React.ReactNode }) => {
  const { lobbyId } = useLobby();
  const { phase } = useGame();
  const { playerId } = usePlayer();
  const [partnerRoll, setPartnerRoll] = useState<number | null>(null);
  const [kidsRoll, setKidsRoll] = useState<number | null>(null);
  const isFirstRender = useRef(true);

  // Load previously rolled values from DB on mount
  useEffect(() => {
    if (!playerId) return;
    getPlayerById(playerId)
      .then((raw) => {
        const cp = (raw as any).characterPlayer;

        if (cp?.supportPartnerParents !== null && cp?.supportPartnerParents !== undefined) {
          setPartnerRoll(rollFromSupport(Number(cp.supportPartnerParents)));
        }

        if (cp?.numberChildren !== null && cp?.numberChildren !== undefined) {
          setKidsRoll(rollFromKids(Number(cp.numberChildren)));
        }
      })
      .catch((err) => console.error('[Phase3] Failed to load rolls from DB:', err));
  }, [playerId]);

  // Reset state when player or lobby changes
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setPartnerRoll(null);
    setKidsRoll(null);
  }, [lobbyId, playerId]);

  // Reset when phase transitions back to PreGame
  const prevPhaseRef = useRef<string | null>(null);
  useEffect(() => {
    const wasRunning = prevPhaseRef.current !== null && prevPhaseRef.current !== "PreGame";
    prevPhaseRef.current = phase;
    if (wasRunning && phase === "PreGame") {
      setPartnerRoll(null);
      setKidsRoll(null);
    }
  }, [phase]);

  const rollOnce = () => Math.floor(Math.random() * 6) + 1;

  const rollPartner = () => {
    if (partnerRoll !== null || !playerId) return;
    const roll = rollOnce();
    setPartnerRoll(roll);
    updatePhase3Rolls(playerId, null, partnerTable[roll].support).catch((err) =>
      console.error('[Phase3] Failed to save partner roll to DB:', err)
    );
  };

  const rollKids = () => {
    if (partnerRoll === null || kidsRoll !== null || !playerId) return;
    const roll = rollOnce();
    setKidsRoll(roll);
    updatePhase3Rolls(playerId, kidsFromRoll(roll), null).catch((err) =>
      console.error('[Phase3] Failed to save kids roll to DB:', err)
    );
  };

  const resetPhase3 = () => {
    setPartnerRoll(null);
    setKidsRoll(null);
  };

  const derived = useMemo(() => {
    const p = partnerRoll ? partnerTable[partnerRoll] : { hasPartner: false, salary: 0, support: 0 };
    const kidsCount = kidsRoll ? kidsFromRoll(kidsRoll) : 0;
    return {
      hasPartner: p.hasPartner,
      partnerSalary: p.salary,
      partnerSupportParents: p.support,
      kidsCount,
    };
  }, [partnerRoll, kidsRoll]);

  const value: Phase3State = {
    partnerRoll,
    kidsRoll,
    ...derived,
    rollPartner,
    rollKids,
    resetPhase3,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const usePhase3 = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePhase3 must be used inside Phase3Provider");
  return ctx;
};

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import * as signalR from "@microsoft/signalr";
import type { GamePhase } from "../types";
export type InvestorProfile = "Conservative" | "Balanced" | "Aggressive";

type GameContextType = {
  phase: GamePhase;
  setPhase: React.Dispatch<React.SetStateAction<GamePhase>>;
  connection: signalR.HubConnection | null;
  lastPlayerJoin: number;

};

type GameProviderProps = {
  children: ReactNode;
  lobbyId?: string | null;
  
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children, lobbyId }: GameProviderProps) => {
  const [phase, setPhase] = useState<GamePhase>("PreGame");
  const [connection, setConnection] = useState<signalR.HubConnection | null>(null);
  const [lastPlayerJoin, setLastPlayerJoin] = useState(0);

  useEffect(() => {
    if (!lobbyId) return;

    const conn = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:5134/gameHub")
      .withAutomaticReconnect()
      .build();

    conn.serverTimeoutInMilliseconds = 2147483647; // ~24.8 days, max safe value for JS setTimeout
    conn.keepAliveIntervalInMilliseconds = 15000;

    const start = async () => {
      try {
        await conn.start();
        await conn.invoke("JoinLobby", lobbyId);
      } catch (e) {
        console.error("SignalR start failed:", e);
      } finally {
        setConnection(conn);
      }
    };

    conn.on("GamePhaseChanged", (newPhase: GamePhase) => {
      const gameEndKeys = [
        "liveyourlife.sheetid",
        "liveyourlife.phase3.v1",
        "liveyourlife.gf2.selections.v1",
        "liveyourlife.gf3.selections.v1",
        "liveyourlife.calc.v2",
        "liveyourlife.calc2.v1",
      ];

      if (newPhase === "Results" || newPhase === "PreGame") {
        gameEndKeys.forEach((key) => localStorage.removeItem(key));
        sessionStorage.removeItem("liveyourlife.lobbyId");
        sessionStorage.removeItem("liveyourlife.playerId");
        sessionStorage.removeItem("liveyourlife.joinedRoom");
      }
      setPhase(newPhase);
    });

    conn.on("PlayerAddedToTeam", () => {
      setLastPlayerJoin(Date.now());
    });

    conn.onreconnected(async () => {
      await conn.invoke("JoinLobby", lobbyId);
    });

    start();

    return () => {
      conn.stop();
    };
  }, [lobbyId]);

  return (
    <GameContext.Provider
      value={{ phase, setPhase, connection, lastPlayerJoin }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
};

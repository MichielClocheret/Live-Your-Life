import React from "react";
import { useLobby } from "./LobbyContext";
import { GameProvider } from "./GameContext";
import { PlayerRoomProvider } from "./PlayerRoomContext";

const AppProviders = ({ children }: { children: React.ReactNode }) => {
  const { lobbyId } = useLobby();

  return (
    <GameProvider lobbyId={lobbyId}>
      <PlayerRoomProvider>
        {children}
      </PlayerRoomProvider>
    </GameProvider>
  );
};

export default AppProviders;

import React, { createContext, useContext, useState, type ReactNode } from "react";

const LOBBY_ID_KEY = "liveyourlife.lobbyId";

type LobbyContextType = {
  lobbyId: string | null;
  setLobbyId: (id: string | null) => void;
};

const LobbyContext = createContext<LobbyContextType | undefined>(undefined);

export const LobbyProvider = ({ children }: { children: ReactNode }) => {
  const [lobbyId, setLobbyIdState] = useState<string | null>(
    () => sessionStorage.getItem(LOBBY_ID_KEY)
  );

  const setLobbyId = (id: string | null) => {
    if (id === null) {
      sessionStorage.removeItem(LOBBY_ID_KEY);
    } else {
      sessionStorage.setItem(LOBBY_ID_KEY, id);
    }
    setLobbyIdState(id);
  };

  return (
    <LobbyContext.Provider value={{ lobbyId, setLobbyId: setLobbyId }}>
      {children}
    </LobbyContext.Provider>
  );
};

export const useLobby = () => {
  const context = useContext(LobbyContext);
  if (!context) throw new Error("useLobby must be used within LobbyProvider");
  return context;
};

import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

const PLAYER_ID_KEY = "liveyourlife.playerId";

type PlayerContextType = {
  playerId: string | null;
  setPlayerId: (id: string | null) => void;
};

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [playerId, setPlayerIdState] = useState<string | null>(
    () => sessionStorage.getItem(PLAYER_ID_KEY)
  );

  const setPlayerId = (id: string | null) => {
    if (id === null) {
      sessionStorage.removeItem(PLAYER_ID_KEY);
    } else {
      sessionStorage.setItem(PLAYER_ID_KEY, id);
    }
    setPlayerIdState(id);
  };

  return (
    <PlayerContext.Provider value={{ playerId, setPlayerId: setPlayerId }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) throw new Error("usePlayer must be used within PlayerProvider");
  return context;
};

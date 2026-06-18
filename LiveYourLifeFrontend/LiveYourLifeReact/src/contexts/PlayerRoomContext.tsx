// src/contexts/PlayerRoomContext.tsx
import React, { createContext, useContext, useState, type ReactNode } from "react";

const JOINED_ROOM_KEY = "liveyourlife.joinedRoom";

type PlayerRoomContextType = {
  joinedRoom: boolean;
  setJoinedRoom: (value: boolean) => void;
};

const PlayerRoomContext = createContext<PlayerRoomContextType | undefined>(undefined);

export const PlayerRoomProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [joinedRoom, setJoinedRoomState] = useState<boolean>(
    () => sessionStorage.getItem(JOINED_ROOM_KEY) === "true"
  );

  const setJoinedRoom = (value: boolean) => {
    if (value) {
      sessionStorage.setItem(JOINED_ROOM_KEY, "true");
    } else {
      sessionStorage.removeItem(JOINED_ROOM_KEY);
    }
    setJoinedRoomState(value);
  };

  return (
    <PlayerRoomContext.Provider value={{ joinedRoom, setJoinedRoom: setJoinedRoom }}>
      {children}
    </PlayerRoomContext.Provider>
  );
};

export const usePlayerRoomStatus = () => {
  const context = useContext(PlayerRoomContext);
  if (!context) throw new Error("usePlayerRoomStatus must be used within PlayerRoomProvider");
  return context;
};

const API_URL = "http://localhost:5134/api/lobbies";
import { createDefaultTeams } from "./teamService";

export async function createLobby(lobbyRequest: any, accessToken: string) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
    body: JSON.stringify(lobbyRequest)
  });

  if (!response.ok) {
    throw new Error("Failed to create lobby");
  }

  const lobby = await response.json();
  const code = lobby.code;
  const lobbyId = lobby.id;


  const teams = await createDefaultTeams(lobbyId);

  return { lobbyId, teams, code };
}


export async function joinLobby(GameCode: string) {
  const response = await fetch(`${API_URL}/join`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      GameCode
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to join lobby");
  }

  return await response.json();
}

export async function GivePersonasToPlayers(lobbyId: string) {
  const url = `${API_URL}/${lobbyId}/personas`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    throw new Error("Failed to give persona's to the players");
  }

  return response.json();
}


export async function getLobby(lobbyId: string) {
  const response = await fetch(`${API_URL}/${lobbyId}`);
  console.log(response);

  if (!response.ok) {
    throw new Error("Failed to get lobby");
  }

  return await response.json();
}

import type { Player, CharacterPlayer, UpdateInvestorsprofileRequestContract, UpdatePlayerCharacterSFRequest, PlayerResponseContract } from "../types";
import axios from "axios";
import type { UpdateTeamIdRequest } from "../types";

const API_URL = "http://localhost:5134/api/players";
const CHARACTER_PLAYER_URL = "http://localhost:5134/api/CharacterPlayer";

export async function getCharacterPlayer(playerId: string): Promise<CharacterPlayer | null> {
  const res = await fetch(`${CHARACTER_PLAYER_URL}/${playerId}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Get character player failed: ${res.status}`);
  return res.json();
}

export async function getPlayerById(id: string): Promise<Player> {
  console.log(`Fetching player with ID: ${id}`);

  const response = await fetch(`${API_URL}/${id}`);
  console.log("Response status:", response.status);

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Fetch error response:", errorText);
    throw new Error("Failed to fetch player");
  }

  const data = await response.json();
  console.log("Fetched player data:", data);

  return data;
}

export async function updatePlayerInvestorsProfile(
  playerId: string,
  score: number
): Promise<void> {
  const body: UpdateInvestorsprofileRequestContract = {
    playerId,
    score,
  };

  const response = await fetch(`${API_URL}/investor-profile`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to update player");
  }
}
export async function updateTeamIdPlayer(playerId: string, teamId: string): Promise<Player> {
  const body: UpdateTeamIdRequest = { playerId, teamId }
  try {
    const response = await axios.patch<Player>(
      `${API_URL}/update-team`,
      body
    );
    console.log("Updated player data:", response.data);
    return response.data;
  } catch (error: any) {
    if (error.response) {
      console.error("Axios error response:", error.response.data);
    } else {
      console.error("Axios error:", error.message);
    }
    throw new Error("Failed to update player's teamId");
  }
}

export async function updatePhase3Rolls(
  playerId: string,
  numberOfChildren: number | null,
  supportPartnerParents: number | null
): Promise<void> {
  const body: Record<string, unknown> = { playerId };
  if (numberOfChildren !== null) body.numberChildren = numberOfChildren;
  if (supportPartnerParents !== null) body.supportPartnerParents = supportPartnerParents;
  await axios.patch(`${API_URL}/phase3rolls`, body);
}

export async function updateSFPlayer(body: UpdatePlayerCharacterSFRequest): Promise<PlayerResponseContract | void> {
  try {
    const { data } = await axios.patch<PlayerResponseContract>(`${API_URL}/updatesf`, body);
    return data;
  } catch (error: any) {
    if (error.response) {
      console.error("Axios error response:", error.response.data);
    } else {
      console.error("Axios error:", error.message);
    }
    throw new Error("Failed to update student phase");
  }
}

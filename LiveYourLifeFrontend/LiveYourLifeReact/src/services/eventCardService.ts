import { createSheet, getSheetByPlayerId } from "./calculationsheetService";

const API_BASE = "http://localhost:5134";

export type EventCardTurnResult = {
  playerId: string;
  playerName: string;
  cardTitle: string;
  cardDescription: string;
  rolls: number[];
  bestRoll: number;
  outcomeDescription: string;
  balanceChange: number;
  isFranchise: boolean;
};

type DrawEventCardResponse = {
  eventCards: EventCardTurnResult[];
};

export async function drawEventCardsForPlayer(playerId: string): Promise<EventCardTurnResult[]> {
  const sheet = (await getSheetByPlayerId(playerId)) ?? (await createSheet(playerId));

  const res = await fetch(`${API_BASE}/api/EventCard/play-turn`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      playerId,
      sheetId: sheet.id,
      phase: 3,
      holidayDestination: "OwnCountry",
    }),
  });

  if (!res.ok) throw new Error(`Draw event cards failed: ${res.status}`);

  const data: DrawEventCardResponse = await res.json();
  return data.eventCards;
}

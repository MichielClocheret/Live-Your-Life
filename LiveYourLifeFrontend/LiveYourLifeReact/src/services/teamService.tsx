const API_BASE_URL = "http://localhost:5134/api/lobbies";


export async function addPlayerToTeam(lobbyId: string, teamId: string, player: any) {
    const url = `${API_BASE_URL}/${lobbyId}/teams/${teamId}/players`;

    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(player),
    });

    if (!response.ok) {
        throw new Error("Failed to add player to team");
    }

    return response.json();
}

export async function createTeam(lobbyId: string, teamRequest: any) {
  const url = `${API_BASE_URL}/${lobbyId}/teams`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(teamRequest),
  });

  if (!response.ok) {
    throw new Error("Failed to create team");
  }

  return response.json(); // returns created team
}

export async function createDefaultTeams(lobbyId: string) {
    const url = `${API_BASE_URL}/${lobbyId}/teams/default`;

    const response = await fetch(url, {
        method: "POST",
    });

    if (!response.ok) {
        throw new Error("Failed to create default teams");
    }

    return response.json(); // returns List<TeamResponseContract>
}

export async function getTeams(lobbyId:string) {
  const url = `${API_BASE_URL}/${lobbyId}/teams`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch teams");
  }
  return response.json(); // returns List<TeamResponseContract>
}

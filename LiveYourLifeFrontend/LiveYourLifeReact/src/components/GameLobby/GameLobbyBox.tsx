import { DndContext } from "@dnd-kit/core";
import { useEffect, useState } from 'react';
import '../../css/components-css/GameLobby/GameLobbyBox.css'
import LobbyInfoBox from './LobyInfoBox';
import StartGameButton from './StartGameButton'
import { useLocation } from "react-router-dom";

import { getTeams } from "../../services/teamService";
import TeamComponent from './teambox';
import type { Team } from '../../types';
import { updateTeamIdPlayer } from "../../services/playerService";
import { AuthContext, useAuth } from "react-oidc-context";
import { useGame } from '../../contexts/GameContext';

import {TeamColors} from '../../teamColors'

const GameLobbyBox = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const user = useAuth();

  const isAdmin = user?.user?.profile?.role === "Admin" ||
    user?.user?.profile?.role === "Docent" ||
    (Array.isArray(user?.user?.profile?.roles) && (
      user.user.profile.roles.includes("admin") ||
      user.user.profile.roles.includes("docent")
    ));
  const isHost = user.isAuthenticated && isAdmin;

  const gameCode = params.get("code");
  const lobbyId = params.get("id");

  const [teams, setTeams] = useState<Team[]>([]);
  const fetchTeams = async () => {
    if (!lobbyId) return;
    try {
      const data = await getTeams(lobbyId);
      setTeams(data);
    } catch (error) {
      console.error("Error fetching teams:", error);
    }
  };
  const { lastPlayerJoin, connection } = useGame();

  // Ensure the host is always in the correct SignalR group using the lobbyId from the URL
  useEffect(() => {
    if (!connection || !lobbyId) return;
    connection.invoke("JoinLobby", lobbyId).catch(console.error);
  }, [connection, lobbyId]);

  useEffect(() => {
    if (!lobbyId) return;
    fetchTeams();
  }, [lobbyId, lastPlayerJoin]);

  // Fallback poll: refresh teams every 5s so players always appear even if a SignalR event is missed
  useEffect(() => {
    if (!lobbyId) return;
    const interval = setInterval(fetchTeams, 5000);
    return () => clearInterval(interval);
  }, [lobbyId]);

  const handleDragEnd = async (event: any) => {
    console.log(user.user?.profile.role);
    if (!isAdmin) return; // Only allow drag for admins

    const { active, over } = event;
    if (!over) return;

    const playerId = active.id;
    const targetTeamId = over.id;

    setTeams((prevTeams) => {
      const sourceTeam = prevTeams.find(team =>
        team.players?.some(p => p.id === playerId)
      );

      if (!sourceTeam) return prevTeams;

      const movedPlayer = sourceTeam.players.find(p => p.id === playerId);

      if (!movedPlayer) return prevTeams;

      return prevTeams.map(team => {
        // remove from old team
        if (team.id === sourceTeam.id) {
          return {
            ...team,
            players: team.players.filter(p => p.id !== playerId),
          };
        }

        // add to new team
        if (team.id === targetTeamId) {
          return {
            ...team,
            players: [...(team.players ?? []), movedPlayer],
          };
        }

        return team;
      });
    });
    try {
      await updateTeamIdPlayer(playerId, targetTeamId);
      await fetchTeams();
    } catch (error) {
      console.error("Failed to update player team:", error);
    }
  };

  return (
    <div id="GameLobbyBox">
      <div className="yellow-bar">
        <h2>Game Lobby</h2>
        <div id="lobbyinfo">
          <LobbyInfoBox text={`Game Code : ${gameCode}`} />
        </div>
      </div>

      {!isHost && 
      (<div id='GameState'>
        <p>waiting for the game to start</p>
      </div>)}


      <DndContext onDragEnd={handleDragEnd}>
        <div className="teams">
          {teams.map((team, index) => (
            <TeamComponent key={team.id} team={team} isAdmin={isAdmin} color={TeamColors[index % TeamColors.length]} />
          ))}
        </div>
      </DndContext>
      <StartGameButton lobbyId={lobbyId} canStart={isHost}></StartGameButton>
      {isHost && <p>Click to begin when all players have joined</p>}
    </div>
  );
};

export default GameLobbyBox;

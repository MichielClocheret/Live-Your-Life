import React, { useEffect } from "react";
import { useGame } from "../contexts/GameContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useUserRoles } from "../useUserRoles";
import {usePlayerRoomStatus} from "../contexts/PlayerRoomContext";
import { useLobby } from "../contexts/LobbyContext";
const PhaseNavigator: React.FC = () => {
  const { phase } = useGame();
  const navigate = useNavigate();
  const location = useLocation();
  const { lobbyId } = useLobby();

  const { roles, loading } = useUserRoles();
  const isHost = roles.includes("Docent") || roles.includes("Admin");
  const { joinedRoom } = usePlayerRoomStatus();

  useEffect(() => {
    if (loading) return;
    console.log("Current phase:", phase);
    console.log("LobbyId from context:", lobbyId);

    if (phase === "PreGame") return;

    if (!isHost && !joinedRoom) {
  // Player hasn't joined room yet, so don't navigate anywhere
  return;
}


    switch (phase) {
      case "Lobby":
        return;
      case "InvestersProfile":
        if (isHost) {
          navigate(`/DocentInvestorProfile/${lobbyId}`);
        } else {
          navigate("/InvestorProfilePage");
        }
        break;

      case "Personas":
        if (isHost) {
          return;
        } else {
          navigate("/PersonaPage");
        }
        break;
      case "GamePhase1":
        if (isHost) {
          return;
        } else {
          navigate("/StudentPhasePage");
        }
        break;
      case "GamePhase2":
        if (isHost) {
          return;
        } else {
          const phase2Allowed = ["/GameFase2", "/CalculationSheet2", "/PersonaPage"];
          if (!phase2Allowed.includes(location.pathname)) {
            navigate("/GameFase2");
          }
        }
        break;
      case "GamePhase3":
        if (isHost) {
          return;
        } else {
          const phase3Allowed = ["/GameFase3", "/CalculationSheet3", "/PersonaPage"];
          if (!phase3Allowed.includes(location.pathname)) {
            navigate("/GameFase3");
          }
        }
        break;
      case "Results":
        if (isHost) {
          return;
        } else {
          navigate("/");
        }
        break;
      default:
        navigate("/");
        break;
    }
  }, [phase, isHost, loading, navigate, location.pathname, joinedRoom]);

  return null;
};

export default PhaseNavigator;

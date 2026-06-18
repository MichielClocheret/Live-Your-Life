import "../../css/PersonaPage.css";
import Brent from "../../../src/assets/Persona-images/Brent.png";
import Dounia from "../../../src/assets/Persona-images/Dounia.png";
import Emma from "../../../src/assets/Persona-images/Emma.png";
import Ishan from "../../../src/assets/Persona-images/Ishan.png";
import Lena from "../../../src/assets/Persona-images/Lena.png";
import Nina from "../../../src/assets/Persona-images/Nina.png";
import Rik from "../../../src/assets/Persona-images/Rik.png";
import Stijn from "../../../src/assets/Persona-images/Stijn.png";
import Ujana from "../../../src/assets/Persona-images/Ujana.png";
import Yassin from "../../../src/assets/Persona-images/Yassin.png";

// Components
import GameHeader from '../../components/GameHeader'

import {usePlayer } from "../../contexts/PlayerContext";
import { useLobby } from "../../contexts/LobbyContext";

import { GivePersonasToPlayers } from "../../services/lobbyService";
import { useEffect, useState } from "react";
import { getPlayerById } from "../../services/playerService";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "../../components/Button";
const personaMap: Record<string, string> = {
  Brent,
  Dounia,
  Emma,
  Ishan,
  Lena,
  Nina,
  Rik,
  Stijn,
  Ujana,
  Yassin,
};

const PersonaPage = () => {
 const { playerId } = usePlayer();
 const { lobbyId } = useLobby();
 const [player, setPlayer] = useState<any>(null);
 const navigate = useNavigate();
 const { state } = useLocation();
 const cameFromGame = !!(state as any)?.from;

  console.log("Player ID:", playerId);  
  

    useEffect(() => {
    if (!playerId) return;

    const fetchPlayer = async () => {
      try {
        if (!cameFromGame) {
          await GivePersonasToPlayers(String(lobbyId));
        }
        const player = await getPlayerById(playerId);
        setPlayer(player);
      } catch (e) {
        console.error("Failed to fetch player", e);
      }
    };

    fetchPlayer();
  }, [playerId]);


  const personaName = player?.characterPlayer?.name;

const personaImg = personaName ? personaMap[personaName] : null;

  return (
    <>
      <GameHeader/>
      <div className="persona-page">
        {cameFromGame && (
          <div style={{ display: "flex", justifyContent: "flex-end", padding: "0 5%" }}>
            <Button text="← Go Back" onClick={() => navigate(-1)} variant="big" />
          </div>
        )}
        <h1>Your assigned persona</h1>
        <p>This is your assigned Persona. here you can explore their interest, studies and more.</p>
        <p>Use this insight to make wise decisions</p>
        {personaImg && <img src={personaImg} alt={player.characterPlayer?.name || "Persona"} />}
      </div>
    </>
  )
}

export default PersonaPage
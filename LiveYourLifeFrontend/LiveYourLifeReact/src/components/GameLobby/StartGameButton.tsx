import '../../css/components-css/GameLobby/StartGameButton.css'
import { useGame } from '../../contexts/GameContext';

interface StartGameButtonProps {
  lobbyId?: string | null;
  canStart?: boolean;
}


const StartGameButton = ({ lobbyId, canStart = false }: StartGameButtonProps) => {
  const { connection } = useGame();

  if (!canStart) {
    return null;
  }

  const handleClick = async () => {
    if (!connection) {
      console.error("No SignalR connection");
      return;
    }
    try {
      console.log("Host clicked start game, invoking ChangePhase on server...");
      await connection.invoke("ChangePhase", lobbyId, "InvestersProfile");
      // No local setPhase needed, server will broadcast
    } catch (err) {
      console.error("Error invoking ChangePhase:", err);
    }
  };

  return (
    <button id="startgame" onClick={handleClick}>
      Start Game
    </button>
  );
};

export default StartGameButton;

import { useState } from 'react'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer';
import JoinGame from '../components/JoinGame';
import "../css/JoinGamePage.css"
import { createLobby } from "../services/lobbyService";
import { useNavigate } from 'react-router-dom';
import { useLobby } from '../contexts/LobbyContext';

// helpfull for testing, but to be replaced later...
const standardLobbyRequest = {
  HostId: "389681eb-db7d-41b9-b120-03aec795a4c2",
  AgeGroup: 18,
  SchoolName: "Standard School",
  SchoolCountry: "USA",
  StartTime: new Date().toISOString(),
  EndTime: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
};

const CreateGamePage = () => {
  const navigate = useNavigate();
  const { setLobbyId } = useLobby();

  async function handlePlayGame() {
    try {
      const lobbyRequest = {
        ...standardLobbyRequest,
      }

      const lobby = (await createLobby(lobbyRequest, ""));
      const lobbyId = lobby.lobbyId
      const gameCode = lobby.code;

      console.log("Lobby created:", lobbyId);
      setLobbyId(lobbyId);

      // Redirect to game lobby page
      navigate(`/GameLobbyPage?id=${lobbyId}&code=${gameCode}`);
    } catch (err) {
      console.error("Lobby creation failed", err);
    }
  }
  const [gameCode, setGameCode] = useState('');
  return (
    <div>
      <Navigation />
      <JoinGame title='Create Game' paragraafTekst='Decide the GameGode Or go with default'
        buttonTekst='Next' onSubmit={handlePlayGame}>
        <div className='code-cotainer'>
          <p className='GameCode-Paragraaf'>Game Code</p>
          <input className='JoinGame-Input' placeholder='Enter 6-digit code or default' type='text' value={gameCode}
            onChange={(e) => setGameCode(e.target.value)} />
        </div>
      </JoinGame>
      <Footer />
    </div>
  )
}

export default CreateGamePage

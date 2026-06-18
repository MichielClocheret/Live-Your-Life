import { useState } from 'react'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer';
import JoinGame from '../components/JoinGame';
import "../css/JoinGamePage.css"
import { useNavigate } from 'react-router-dom';
import { usePlayerRoomStatus } from "../contexts/PlayerRoomContext";
import { useLobby } from '../contexts/LobbyContext';
import { usePlayer } from '../contexts/PlayerContext';

import { joinLobby } from "../services/lobbyService";
import { getLobby } from "../services/lobbyService";

import { addPlayerToTeam } from "../services/teamService";
import { createTeam } from "../services/teamService";



const JoinGameLObby = () => {
    const { setLobbyId } = useLobby();
    const { setPlayerId } = usePlayer();

    const navigate = useNavigate();
    const { setJoinedRoom } = usePlayerRoomStatus();

    const handleSubmit = async () => {
        try {
            if (!gameCode) {
                alert("Please enter a game code");
                return;
            }

            if (!playerName.trim()) {
                alert("Please enter a player name");
                return;
            }
            const lobbyId = await joinLobby(gameCode);

            let lobby = await getLobby(lobbyId);

            let teamWithSpace = lobby.teams.find((t: any) => t.players.length < 5);

            if (!teamWithSpace) {
                const newTeamName = `Team ${(lobby as any).teams.length + 1}`;
                teamWithSpace = await createTeam(lobbyId, { name: newTeamName });
                // fetch again because it is updated
                lobby = await getLobby(lobbyId);
            }


            // 4. Add player to team (send your player data here)
            const player = await addPlayerToTeam(lobbyId, teamWithSpace.id, {
                name: playerName,
            });
            setPlayerId(player.id);
            setJoinedRoom(true);
            setLobbyId(lobbyId);



            // 5. Navigate to lobby page
            navigate(`/GameLobbyPage?id=${lobbyId}&code=${gameCode}`);


        } catch (err) {
            console.error("Error fetching lobby:", err);
            alert("Lobby not found.");
        }
    };

    const [gameCode, setGameCode] = useState('');
    const [playerName, setPlayerName] = useState('');


    return (
        <div>
            <Navigation />
            <JoinGame title='Join Game' paragraafTekst='Enter the game code to start playing'
                buttonTekst='Next' onSubmit={handleSubmit}>
                <div className='code-cotainer'>
                    <p className='GameCode-Paragraaf'>Game Code</p>
                    <input className='JoinGame-Input' placeholder='ENTER 6-DIGIT CODE' type='text' value={gameCode}
                        onChange={(e) => setGameCode(e.target.value)} />
                </div>

                <div className='code-cotainer'>
                    <p className='GameCode-Paragraaf'>PlayerName</p>
                    <input className='JoinGame-Input' placeholder='Enter your Name to play!' type='text' value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)} />
                </div>
            </JoinGame>
            <Footer />
        </div>
    )
}

export default JoinGameLObby
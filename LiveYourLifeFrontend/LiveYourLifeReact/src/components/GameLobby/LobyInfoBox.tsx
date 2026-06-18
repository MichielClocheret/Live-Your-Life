import '../../css/components-css/GameLobby/LobbyInfoBox.css'

interface LobbyInfoBoxProps{
    text: string;
}
const LobbyInfoBox = ({text} : LobbyInfoBoxProps) => {
   return (
    <div id="LobbyInfoBox"> {text}</div>
   )
};

export default LobbyInfoBox
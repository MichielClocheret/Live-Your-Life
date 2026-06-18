import { useDroppable } from "@dnd-kit/core";
import type { Team } from "../../types";
import PlayerComponent from "./playerbox";
import "../../css/components-css/GameLobby/team.css";

interface TeamProps {
  team: Team;
  color: string;
  isAdmin: boolean;
}

export default function TeamComponent({ team, color, isAdmin }: TeamProps) {
  if (!team) {
    return <div className="team-box">Team data not available</div>;
  }

  const { setNodeRef, isOver } = useDroppable({
    id: team.id,
  });

  const players = team.players ?? [];
  const backgroundColor = isOver ? "#eee" : color;

  return (
    <div
      ref={setNodeRef}
      className="team-box"
      style={{
        backgroundColor,
        borderWidth: "2px",
        borderStyle: "solid",
      }}
    >
      <h3>{team.name}</h3>

      <div className="team-container">
        {players.length > 0 ? (
          players.map((p) => (
            <PlayerComponent key={p.id} player={p} isAdmin={isAdmin} />
          ))
        ) : (
          <p>No players yet…</p>
        )}
      </div>
    </div>
  );
}

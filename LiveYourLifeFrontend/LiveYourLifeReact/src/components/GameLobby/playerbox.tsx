import { useDraggable } from "@dnd-kit/core";
import type { Player } from "../../types";

interface PlayerProps {
  player: Player;
  isAdmin: boolean;
}

export default function PlayerComponent({ player, isAdmin }: PlayerProps) {
  const draggable = isAdmin
    ? useDraggable({ id: player.id })
    : { attributes: {}, listeners: {}, setNodeRef: undefined, transform: undefined };

  const style = draggable.transform
    ? { transform: `translate(${draggable.transform.x}px, ${draggable.transform.y}px)` }
    : undefined;

  return (
    <div
      ref={draggable.setNodeRef}
      style={style}
      {...draggable.listeners}
      {...draggable.attributes}
      className="player"
    >
      {player.name}
    </div>
  );
}

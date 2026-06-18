import dice1 from "../assets/dice/dice-1.svg";
import dice2 from "../assets/dice/dice-2.svg";
import dice3 from "../assets/dice/dice-3.svg";
import dice4 from "../assets/dice/dice-4.svg";
import dice5 from "../assets/dice/dice-5.svg";
import dice6 from "../assets/dice/dice-6.svg";
import Button from "./Button";

const diceImages = [
  dice1,
  dice2,
  dice3,
  dice4,
  dice5,
  dice6,
];

interface DobbelsteenProps {
  value: number | null;
  onRoll: () => void;
  isRolling: boolean;
  hasRolled: boolean;
}

const Dice = ({ value, onRoll, isRolling, hasRolled }: DobbelsteenProps) => {
  const src = value ? diceImages[value - 1] : dice1;

  return (
        <div style={{ 
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px"}}>
      <img
        src={src}
        alt="Dobbelsteen"
        width={100}
        style={{
          transition: "transform 0.3s ease-in-out",
          transform: isRolling ? "rotate(10deg)" : "rotate(0deg)"
        }}
      />

      {!hasRolled && (
        <Button
          text="Rol"
          onClick={onRoll}
          variant="big"
        />
      )}
    </div>
  );
};

export default Dice;

export async function rollDice(): Promise<number> {
  const response = await fetch("https://localhost:7290/api/dice/roll");

  if (!response.ok) {
    throw new Error("Dice roll failed");
  }

  const result = await response.json();

  return result;
}

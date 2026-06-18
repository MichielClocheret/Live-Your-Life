public record EventCardResult(
    string CardTitle,
    string CardDescription,
    int[]  Rolls,
    int    BestRoll,
    EventOutcome Outcome
);
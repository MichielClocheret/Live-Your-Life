public class EventOutcome
{
    public string Description { get; init; } = "";
    public decimal BalanceChange { get; init; }
    public bool IsFranchise { get; init; }

    public override string ToString() =>
        IsFranchise
            ? $"{Description} → Franchise (zie financiële data p.4–5)"
            : $"{Description} → {BalanceChange:+€#,##0.00;-€#,##0.00;€0}";
}
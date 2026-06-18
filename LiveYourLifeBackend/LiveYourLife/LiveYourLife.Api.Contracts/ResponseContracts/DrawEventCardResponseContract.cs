using System.Collections.Generic;

namespace LiveYourLife.Api.Contracts.ResponseContracts;

public class DrawEventCardResponseContract
{
    public List<EventCardTurnResult> EventCards { get; set; } = new();
}

public class EventCardTurnResult
{
    public Guid PlayerId { get; set; }
    public string PlayerName { get; set; } = "";
    public string CardTitle { get; set; } = "";
    public string CardDescription { get; set; } = "";
    public int[] Rolls { get; set; } = [];
    public int BestRoll { get; set; }
    public string OutcomeDescription { get; set; } = "";
    public decimal BalanceChange { get; set; }
    public bool IsFranchise { get; set; }
}

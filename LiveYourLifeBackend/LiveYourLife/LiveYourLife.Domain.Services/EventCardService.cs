using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Entities;

namespace LiveYourLife.Application.EventCards;

public class EventCardService : IEventCardService
{
    private readonly IEventCardRepository _repo;
    private readonly Random _rng = new();

    public EventCardService(IEventCardRepository repo)
    {
        _repo = repo;
    }

    public async Task<EventCardResult> PlayTurnAsync(
        Player player,
        Calculationsheet sheet,
        int phase,
        HolidayDestination holidayDestination = HolidayDestination.OwnCountry
    )
    {
        // Contract/Entity → Domain
        var state = player.ToPlayerState(sheet, phase);
        // Domain logica
        var deck = await _repo.GetAllAsync();
        var card = deck[_rng.Next(deck.Count)];

        if (card is OnHolidayCard holidayCard)
            holidayCard.Destination = holidayDestination;

        int[] rolls = Enumerable
            .Range(0, 1 + card.BonusRolls(state))
            .Select(_ => _rng.Next(1, 7))
            .ToArray();
        int bestRoll = rolls.Max();
        var outcome = card.Resolve(state, bestRoll);

        // Resultaat terugschrijven naar Persistence entity
        ApplyToSheet(sheet, outcome.BalanceChange);

        return new EventCardResult(card.Title, card.Description, rolls, bestRoll, outcome);
    }

    private static void ApplyToSheet(Calculationsheet sheet, decimal balanceChange)
    {
        if (sheet.F3ImpactEc1 is null)
            sheet.F3ImpactEc1 = balanceChange;
        else if (sheet.F3ImpactEc2 is null)
            sheet.F3ImpactEc2 = balanceChange;
        else if (sheet.F3ImpactEc3 is null)
            sheet.F3ImpactEc3 = balanceChange;
    }
}

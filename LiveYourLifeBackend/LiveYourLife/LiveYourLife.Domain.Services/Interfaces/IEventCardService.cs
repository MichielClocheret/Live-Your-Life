using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Entities;

namespace LiveYourLife.Application.EventCards;

public interface IEventCardService
{
    Task<EventCardResult> PlayTurnAsync(
        Player player,
        Calculationsheet sheet,
        int phase,
        HolidayDestination holidayDestination = HolidayDestination.OwnCountry);
}
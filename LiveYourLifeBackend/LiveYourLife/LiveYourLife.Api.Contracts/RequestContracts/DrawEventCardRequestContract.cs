using System;
using LiveYourLife.Domain.Model;

namespace LiveYourLife.Api.Contracts.RequestContracts;

public class DrawEventCardRequestContract
{
    public Guid PlayerId { get; set; }
    public Guid SheetId { get; set; }
    public int Phase { get; set; }
    public HolidayDestination HolidayDestination { get; set; } = HolidayDestination.OwnCountry;
}

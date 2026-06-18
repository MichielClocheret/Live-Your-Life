using LiveYourLife.Domain.Model;

public class EventCardRepository : IEventCardRepository
{
    private static readonly IReadOnlyList<EventCard> _deck = new List<EventCard>
    {
        new SecondCarCard(),
        new DivorceCard(),
        new InheritanceCard(),
        new HouseOnFireCard(),
        new CarAccidentParkedCard(),
        new CarAccidentHailCard(),
        new CarAccidentTrafficCard(),
        new StormDamagePoolCard(),
        new StormDamageRoofCard(),
        new DismissalCard(),
        new PromotionCard(),
        new NewJobCard(),
        new IllnessSalaryCard(),
        new IllnessDiceCard(),
        new HospitalTreatmentCard(),
        new FinancialSupportCard(),
        new OnHolidayCard(),
        new LeakingRoofCard(),
        new HousingCostsHighCard(),
        new HousingCostsLowCard(),
        new DepressionCard(),
    };

    public Task<IReadOnlyList<EventCard>> GetAllAsync() => Task.FromResult(_deck);
}

using LiveYourLife.Domain.Model;

public interface IEventCardRepository
{
    Task<IReadOnlyList<EventCard>> GetAllAsync();
}
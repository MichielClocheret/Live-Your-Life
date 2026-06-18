using LiveYourLife.Persistence.Entities;

public interface ITeamRepository
{
    Task<Team> CreateTeamAsync(Team team);

    Task<Team> UpdateTeamAsync(Team team);

    Task<Team> GetByIdAsync(Guid Id);

    Task<IEnumerable<Team>> GetAllAsync();
}
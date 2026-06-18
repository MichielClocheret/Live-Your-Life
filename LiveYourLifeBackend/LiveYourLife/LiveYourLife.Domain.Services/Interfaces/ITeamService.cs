using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;

namespace LiveYourLife.Domain.Services.Interfaces
{
    public interface ITeamService
    {
        Task<TeamResponseContract> CreateTeamAsync( Guid lobbyId, TeamRequestContract request);

        Task<TeamResponseContract> GetByIdAsync(Guid id);
        public Task<List<TeamResponseContract>> CreateDefaultTeamsAtGameStartAsync(Guid lobbyid);

        public Task<PlayerResponseContract> AddPlayer(PlayerRequestContract request, Guid Lobbyid, Guid TeamId);

        Task<IEnumerable<TeamResponseContract>> GetAllAsync(Guid lobbyid);

        Task<TeamResponseContract> UpdateAsync(TeamRequestContract team);

        Task<TeamResponseContract> UpdateByIdAsync(Guid id, string newName);
    }
}

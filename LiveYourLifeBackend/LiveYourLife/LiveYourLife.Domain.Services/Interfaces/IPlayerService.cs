using System;
using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Persistence;
using LiveYourLife.Persistence.Entities;

namespace LiveYourLife.Domain.Services.Interfaces;

public interface IPlayerService
{
    Task<PlayerResponseContract> GetByIdAsync(Guid id);

    Task<PlayerResponseContract> CreatePlayer(PlayerRequestContract contract);

    Task JoinTeam(Guid teamid, PlayerRequestContract contract);

    Task<PlayerResponseContract> UpdateTeamIdAsync(UpdateTeamIdRequest contract);

    Task UpdatePlayerAsync(UpdatePlayerRequestContract contract);

    Task<int?> UpdateInvestorsProfileScore(UpdateInvestorsprofileRequestContract contract);

    Task<PlayerResponseContract> UpdatePlayerSF(UpdatePlayerCharacterSFRequest contract);

    Task UpdatePhase3Rolls(UpdatePhase3RollsRequest contract);
}

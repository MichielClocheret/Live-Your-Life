using System;
using LiveYourLife.Persistence.Entities;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;

namespace LiveYourLife.Persistence.Interfaces;

public interface IPlayerRepository
{
    Task<Player> CreatePlayerAsync(Player player);

    Task<Player> GetByIdAsync(Guid id);

    Task<IEnumerable<Player>> GetPlayersByTeamIdAsync(Guid id);

    Task<IEnumerable<Player>> GetAllPlayersAsync();

    Task<Player> UpdatePlayerAsync(Player player);
}

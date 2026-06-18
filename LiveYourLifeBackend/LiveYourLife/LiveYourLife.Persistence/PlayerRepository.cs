using System;
using LiveYourLife.Persistence.Entities;
using LiveYourLife.Persistence.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace LiveYourLife.Persistence;

public class PlayerRepository(SyntaxerrorsContext context) : IPlayerRepository
{
    public async Task<Player> CreatePlayerAsync(Player player)
    {
        await context.Players.AddAsync(player);
        await context.SaveChangesAsync();

        return player;
    }

    public async Task<IEnumerable<Player>> GetAllPlayersAsync()
    {
        return await context.Players.ToListAsync();
    }

    public async Task<Player> GetByIdAsync(Guid id)
    {
        return await context
            .Players.Include(p => p.Calculationsheets)
            .FirstOrDefaultAsync(p => p.Id == id);
    }

    public async Task<IEnumerable<Player>> GetPlayersByTeamIdAsync(Guid id)
    {
        return await context.Players.Where(p => p.TeamId == id).ToListAsync();
    }

    public async Task<Player> UpdatePlayerAsync(Player player)
    {
        context.Players.Update(player);

        await context.SaveChangesAsync();

        return player;
    }
}

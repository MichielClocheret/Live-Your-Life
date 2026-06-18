using System;
using LiveYourLife.Persistence.Entities;
using LiveYourLife.Persistence.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace LiveYourLife.Persistence;

public class CharacterPlayerRepository(SyntaxerrorsContext context) : ICharacterPlayerRepository
{
    public async Task<IEnumerable<Player>> GetAllCharactersAsync()
    {
        return await context.Players.ToListAsync();
    }

    public async Task<Player> GetByPlayerIdAsync(Guid id)
    {
        return await context.Players
            .Include(p => p.Calculationsheets)
            .FirstOrDefaultAsync(p => p.Id == id);
    }

    public async Task<Player> AddAsync(Player player)
    {
        await context.Players.AddAsync(player);
        await context.SaveChangesAsync();
        return player;
    }

    public async Task UpdateAsync(Player player)
    {
        context.Players.Update(player);
        await context.SaveChangesAsync();
    }
}

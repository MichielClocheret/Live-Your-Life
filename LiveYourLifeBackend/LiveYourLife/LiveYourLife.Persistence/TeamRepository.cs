using System;

using LiveYourLife.Persistence.Entities;
using Microsoft.EntityFrameworkCore;

namespace LiveYourLife.Persistence;

public class TeamRepository(SyntaxerrorsContext context) : ITeamRepository
{
    public async Task<Team> CreateTeamAsync(Team team)
    {
        await context.Teams.AddAsync(team);
        await context.SaveChangesAsync();

        return await context.Teams
            .Include(t => t.Lobby)
            .FirstOrDefaultAsync(t => t.Id == team.Id);
    }

    public async Task<IEnumerable<Team>> GetAllAsync()
    {
        return await context.Teams.ToListAsync();
    }

    public async Task<Team> GetByIdAsync(Guid Id)
    {
        return await context.Teams.FindAsync(Id);
    }

    public async Task<Team> UpdateTeamAsync(Team team)
    {
        context.Teams.Update(team);

        await context.SaveChangesAsync();

        return team;
    }
}

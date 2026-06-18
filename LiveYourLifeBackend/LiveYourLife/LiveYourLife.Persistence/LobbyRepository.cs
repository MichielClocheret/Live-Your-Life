using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Persistence
{
    public class LobbyRepository(SyntaxerrorsContext context) : ILobbyRepository
    {
        public Lobby CreateLobby(Lobby lobby)
        {
            context.Add(lobby);
            context.SaveChanges();
            return lobby;
        }

        public async Task<Lobby?> GetLobbyAsync(Guid id)
        {
            return await context.Lobbies
                                .Include(l => l.Teams)
                                .ThenInclude(t => t.Players)
                                .ThenInclude(p => p.Calculationsheets)
                                .FirstOrDefaultAsync(l => l.Id == id);
        }


        public async Task UpdateAsync(Lobby lobby)
        {
            context.Lobbies.Update(lobby);
            await context.SaveChangesAsync();
        }


        public async Task<Lobby?> JoinLobby(string Gamecode)
        {
            var lobby = await context.Lobbies.Include(t => t.Teams)
                .ThenInclude(l => l.Players)
                .FirstOrDefaultAsync(l => l.GameCode == Gamecode);
            return lobby;
        }
    }
}

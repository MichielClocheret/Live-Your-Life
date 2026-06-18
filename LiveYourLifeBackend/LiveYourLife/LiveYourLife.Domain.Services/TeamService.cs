using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Model;
using LiveYourLife.Domain.Services.Interfaces;
using LiveYourLife.Domain.Services.Mapping;
using LiveYourLife.Persistence.Entities;
using LiveYourLife.Persistence.Interfaces;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.VisualBasic;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Domain.Services
{

    public class TeamService(ITeamRepository teamRepo, ILobbyRepository lobbyRepo, IPlayerRepository playerRepo, IHubContext<GameHub> hub
) : ITeamService
    {
        public async Task<List<TeamResponseContract>> CreateDefaultTeamsAtGameStartAsync(Guid lobbyid)
        {
            var lobby = await lobbyRepo.GetLobbyAsync(lobbyid);

            var teams = new List<Team>();

            for (int i = 0; i < 5; i++)
            {
                var team = new Team
                {
                    Id = Guid.NewGuid(),
                    Name = "",
                    LobbyId = lobby.Id,
                    Players = new List<Player>()
                };

                await teamRepo.CreateTeamAsync(team);
            }

            return teams
                .Select(team => team.AsModel().AsContract())
                .ToList();
        }

        public async Task<TeamResponseContract> CreateTeamAsync(Guid lobbyId, TeamRequestContract request)
        {
            var lobby = await lobbyRepo.GetLobbyAsync(lobbyId);

            if (lobby == null)
                throw new Exception("Lobby not found");

            var teamAsEntity = request.AsModel().AsEntity();

            teamAsEntity.LobbyId = lobby.Id;

            await teamRepo.CreateTeamAsync(teamAsEntity);

            return teamAsEntity.AsModel().AsContract();

        }

        public async Task<IEnumerable<TeamResponseContract>> GetAllAsync(Guid lobbyId)
        {
            var lobby = await lobbyRepo.GetLobbyAsync(lobbyId);
            var teams = lobby.Teams;

            var contracts = teams.Select(p => p.AsContract());
            return contracts;
        }

        public async Task<PlayerResponseContract> AddPlayer(PlayerRequestContract playerrequest, Guid Lobbyid, Guid TeamId)
        {
            var lobby = await lobbyRepo.GetLobbyAsync(Lobbyid);

            var team = lobby.Teams.FirstOrDefault(t => t.Id == TeamId);
            if (team == null)
                throw new Exception("Team not found.");

            var player = playerrequest.AsModel();
            var playerEntity = player.AsEntity();
            playerEntity.TeamId = TeamId;

            await playerRepo.CreatePlayerAsync(playerEntity);

            await hub.Clients
    .Group(Lobbyid.ToString())
    .SendAsync("PlayerAddedToTeam", Lobbyid, TeamId, playerrequest);


            return playerEntity.FromEntityToModel().AsContract();
        }

        public async Task<TeamResponseContract> GetByIdAsync(Guid id)
        {
            var team = await teamRepo.GetByIdAsync(id);
            return team.AsModel().AsContract();
        }

        public async Task<TeamResponseContract> UpdateAsync(TeamRequestContract team)
        {
            var entity = team.AsModel().AsEntity();
            await teamRepo.UpdateTeamAsync(entity);

            return entity.AsModel().AsContract();
        }

        public async Task<TeamResponseContract> UpdateByIdAsync(Guid id, string newName)
        {
            var team = await teamRepo.GetByIdAsync(id);

            team.Name = newName;
            await teamRepo.UpdateTeamAsync(team);

            return team.AsModel().AsContract();
        }
    }
}

using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Domain.Services.Mapping
{
    public static class TeamMapping
    {
        public static TeamModel AsModel(this TeamRequestContract contract)
        {
            return new TeamModel
            {
                Id = Guid.NewGuid(),
                Name = contract.Name,
                Players = contract.Players?
                .Select(p => p.AsModel())
                .ToList() ?? new List<PlayerModel>()
            };
        }

        public static TeamResponseContract AsContract(this TeamModel model)
        {
            return new TeamResponseContract
            {
                Id = model.Id,
                Name = model.Name,
                LobbyId = model.LobbyId,
                Players = model.Players?
                .Select(p => p.AsContract())
                .ToList() ?? new List<PlayerResponseContract>()
            };
        }

        public static Team AsEntity(this TeamModel model)
        {
            return new Team
            {
                Id = model.Id,
                Name = model.Name,
                LobbyId = model.LobbyId,
                Players = model.Players?
                    .Select(p => p.AsEntity())
                    .ToList() ?? new List<Player>()
            };
        }

        public static TeamModel AsModel(this Team team)
        {
            return new TeamModel
            {
                Id = team.Id,
                Name = team.Name,
                LobbyId = team.LobbyId,
                Players = team.Players?
                .Select(p => p.FromEntityToModel())
                .ToList() ?? new List<PlayerModel>()
            };
        }

        public static TeamResponseContract AsContract(this Team team)
        {
            return new TeamResponseContract
            {
                Id = team.Id,
                Name = team.Name,
                LobbyId = team.LobbyId,
                Players = team.Players?
                    .Select(p => new PlayerResponseContract
                    {
                        Id = p.Id,
                        TeamId = p.TeamId ?? Guid.Empty,
                        Name = p.Name,
                        InvestorsProfile = p.InvestorProfile,
                        characterPlayer = p.AsContract()
                    })
                    .ToList() ?? new List<PlayerResponseContract>()
            };
        }
    }
}

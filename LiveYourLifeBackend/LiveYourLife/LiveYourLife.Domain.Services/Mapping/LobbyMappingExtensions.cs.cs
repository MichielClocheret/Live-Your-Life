using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using LiveYourLife.Persistence.Entities;

namespace LiveYourLife.Domain.Services.Mapping
{
    public static class LobbyMappingExtensions
    {
        // Request -> Model
        public static LobbyModel ToLobbyModel(this LobbyRequest request)
        {
            return new LobbyModel
            {
                HostId = request.HostId,
                AgeGroup = request.AgeGroup,
                CurrentPhase = request.CurrentPhase,
                SchoolName = request.SchoolName,
                SchoolCountry = request.SchoolCountry,
                StartTime = request.StartTime,
                EndTime = request.EndTime,
                ClosedEarly = null
            };
        }

        // Model -> Response
        public static LobbyResponse ToLobbyResponse(this LobbyModel model)
        {
            return new LobbyResponse
            {
                Id = model.Id,
                HostId = model.HostId,
                AgeGroup = model.AgeGroup,
                currentPhase = model.CurrentPhase,
                SchoolName = model.SchoolName,
                SchoolCountry = model.SchoolCountry,
                StartTime = model.StartTime,
                EndTime = model.EndTime,
                ClosedEarly = model.ClosedEarly,
                Code = model.GameCode,
                Teams = model.Teams.Select(t => t.AsContract()).ToList()
            };
        }

        public static LobbyModel AsModel(this Lobby entity)
        {
            return new LobbyModel
            {
                Id = entity.Id,
                HostId = entity.HostId,
                AgeGroup = entity.AgeGroup,
                CurrentPhase = Enum.TryParse<GamePhase>(entity.Gamephase, false, out var parsedGamephase) ? parsedGamephase : GamePhase.PreGame,
                SchoolName = entity.SchoolName,
                SchoolCountry = entity.SchoolCountry,
                StartTime = entity.StartTime,
                EndTime = entity.EndTime,
                GameCode = entity.GameCode,
                ClosedEarly = entity.ClosedEarly.HasValue ? (bool?)(entity.ClosedEarly.Value != 0) : null,
                Teams = entity.Teams.Select(t => t.AsModel()).ToList()
            };
        }

        public static Lobby AsEntity(this LobbyModel model)
        {
            return new Lobby
            {
                HostId = model.HostId,
                AgeGroup = model.AgeGroup,
                Gamephase = model.CurrentPhase.ToString(),
                SchoolName = model.SchoolName,
                SchoolCountry = model.SchoolCountry,
                StartTime = model.StartTime,
                EndTime = model.EndTime,
                ClosedEarly = model.ClosedEarly.HasValue ? (sbyte?)(model.ClosedEarly.Value ? 1 : 0) : null,
                GameCode = model.GameCode,
                Teams = model.Teams.Select(t => t.AsEntity()).ToList()
            };
        }
    }
}

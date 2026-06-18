using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Model;
using LiveYourLife.Domain.Services.Mapping;
using LiveYourLife.Persistence.Entities;
using Microsoft.AspNetCore.SignalR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Domain.Services
{
    public class LobbyService(ILobbyRepository repository, IHubContext<GameHub> hub) : IlobbyService
    {
        public LobbyResponse CreateLobby(LobbyRequest lobbyRequest)
        {
            var lobby = lobbyRequest.ToLobbyModel().AsEntity();

            lobby.GameCode = GenerateRandomCode();

            var lobbycreate = repository.CreateLobby(lobby);
            return lobbycreate.AsModel().ToLobbyResponse();
        }


        public async Task<LobbyResponse> GetLobby(Guid id)
        {
            var LobbyEntity = await repository.GetLobbyAsync(id);
            var lobbyResponse = LobbyEntity.AsModel().ToLobbyResponse();
            return lobbyResponse;
        }

        public async Task<LobbyResponse?> JoinLobby(string Gamecode)
        {
            var lobbyEntity = await repository.JoinLobby(Gamecode);
            var lobbyModel = lobbyEntity?.AsModel();

            if (lobbyModel == null)
                return null;
            var lobbyresponse = lobbyModel.ToLobbyResponse();

            return lobbyresponse;
        }

        private static readonly string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        private static readonly Random random = new Random();

        private string GenerateRandomCode(int length = 6)
        {
            return new string(Enumerable.Range(0, length)
                .Select(_ => chars[random.Next(chars.Length)])
                .ToArray());
        }

        public async Task<bool> ChangePhase(Guid lobbyId, Guid userId, GamePhase newPhase)
        {
            //haalt de lobby op
            var lobby = await repository.GetLobbyAsync(lobbyId);
            
            // authorisatie voorlopig uit want lastig in fe
            //if (lobby == null || lobby.HostId != userId)
            //    return false;

            //gamephase veranderen maar naar string , word als string in db opgeslagen
            lobby.Gamephase = newPhase.ToString();

            //update db
            await repository.UpdateAsync(lobby);

            await hub.Clients.Group(lobbyId.ToString())
                .SendAsync("GamePhaseChanged", newPhase.ToString());

            return true;
        }
    }

}


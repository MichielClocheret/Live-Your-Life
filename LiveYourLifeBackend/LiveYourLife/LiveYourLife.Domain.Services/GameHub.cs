using LiveYourLife.Domain.Model;
using LiveYourLife.Domain.Services.Interfaces;
using Microsoft.AspNetCore.SignalR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace LiveYourLife.Domain.Services
{
    public class GameHub(IlobbyService _lobbyService, IGameService _gameService) : Hub
    {
        public async Task JoinLobby(Guid lobbyId)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, lobbyId.ToString());
        }

        public async Task LeaveLobby(Guid lobbyId)
        {
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, lobbyId.ToString());
        }
        public async Task<bool> ChangePhase(Guid lobbyId, string newPhase)
        {
            if (!Enum.TryParse<GamePhase>(newPhase, out var phaseEnum))
                throw new HubException("Invalid game phase");

            var userId = Guid.Empty;

            if (phaseEnum == GamePhase.Personas)
            {
                await _gameService.GeefPersonaAanElkePlayer_InElkTeam_InLobby(lobbyId);
            }

            return await _lobbyService.ChangePhase(lobbyId, userId, phaseEnum);
        }

    }

}

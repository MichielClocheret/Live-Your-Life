using System;

namespace LiveYourLife.Domain.Services.Interfaces;

public interface IGameService
{
    Task GeefPersonaAanElkePlayer_InElkTeam_InLobby(Guid lobbyid);
    Task AssignJobToPersona(Guid playerId, int worp);
}

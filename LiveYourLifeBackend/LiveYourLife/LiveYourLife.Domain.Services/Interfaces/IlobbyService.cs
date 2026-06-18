using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Entities;

public interface IlobbyService
{
    LobbyResponse CreateLobby(LobbyRequest lobbyRequest);

    Task<LobbyResponse> GetLobby(Guid id);

    Task<LobbyResponse?> JoinLobby(string Gamecode);


    Task<bool> ChangePhase(Guid lobbyId, Guid userId, GamePhase newPhase);
}
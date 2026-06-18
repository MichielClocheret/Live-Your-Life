using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Entities;

public interface ILobbyRepository
{
    Lobby CreateLobby(Lobby lobby);

    public Task<Lobby?> GetLobbyAsync(Guid Id);

    public Task UpdateAsync(Lobby lobby);

    public Task<Lobby?> JoinLobby(string Gamecode);
}
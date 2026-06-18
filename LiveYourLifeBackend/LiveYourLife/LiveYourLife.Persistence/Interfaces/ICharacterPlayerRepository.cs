using System;
using LiveYourLife.Persistence.Entities;

namespace LiveYourLife.Persistence;

public interface ICharacterPlayerRepository
{
    Task<IEnumerable<Player>> GetAllCharactersAsync();
    Task<Player> GetByPlayerIdAsync(Guid Id);
    Task<Player> AddAsync(Player character);
    Task UpdateAsync(Player character);
}

using System;
using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Domain.Services.Interfaces;
using LiveYourLife.Domain.Services.Mapping;
using LiveYourLife.Persistence;
using LiveYourLife.Persistence.Entities;
using LiveYourLife.Persistence.Interfaces;

namespace LiveYourLife.Domain.Services;

public class CharacterPlayerService(ICharacterPlayerRepository _characterPlayerRepository) : ICharacterPlayerService
{
    public async Task<Player> GetByPlayerIdAsync(Guid id)
    {
        var characterPlayer =
               await _characterPlayerRepository.GetByPlayerIdAsync(id);

        if (characterPlayer == null)
            throw new KeyNotFoundException(
                $"CharacterPlayer not found for PlayerId {id}");

        return characterPlayer;
    }

    public async Task UpdateCharacterPlayer(UpdateCharacterPlayerRequestContract contract)
    {
        var character =
                await _characterPlayerRepository.GetByPlayerIdAsync(contract.PlayerId)
                ?? throw new KeyNotFoundException();

        character.ApplyCharacterPlayerUpdates(contract);

        await _characterPlayerRepository.UpdateAsync(character);
    }
}

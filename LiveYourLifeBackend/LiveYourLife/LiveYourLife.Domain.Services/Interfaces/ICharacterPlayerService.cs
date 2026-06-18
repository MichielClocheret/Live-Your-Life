using System;
using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Persistence.Entities;
using Microsoft.AspNetCore.Mvc;

namespace LiveYourLife.Domain.Services.Interfaces;

public interface ICharacterPlayerService
{
    Task<Player> GetByPlayerIdAsync(Guid id);
    Task UpdateCharacterPlayer(UpdateCharacterPlayerRequestContract contract);
}

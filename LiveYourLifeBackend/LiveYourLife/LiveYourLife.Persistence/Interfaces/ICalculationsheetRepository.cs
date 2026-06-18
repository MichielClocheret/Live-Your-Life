using System;
using LiveYourLife.Persistence.Entities;

namespace LiveYourLife.Persistence.Interfaces;

public interface ICalculationsheetRepository
{
    Task<Calculationsheet> Create(Calculationsheet sheet);

    Task<Calculationsheet> GetCalculationsheet(Guid id);

    Task<Calculationsheet?> GetByPlayerId(Guid playerId);

    Task Update(Calculationsheet calculationsheet);
}

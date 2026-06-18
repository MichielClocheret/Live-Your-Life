using System;
using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;

namespace LiveYourLife.Domain.Services.Interfaces;

public interface ICalculationsheetService
{
    Task<CalculationsheetReponseContract> Create(CalculationsheetRequestContract calculationsheetToMake);

    Task<CalculationsheetReponseContract> GetCalculationsheet(Guid id);

    Task<CalculationsheetReponseContract?> GetByPlayerId(Guid playerId);

    Task Update(UpdateCalculationsheetRequestContract calculationsheet);
}

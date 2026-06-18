using System;
using LiveYourLife.Persistence.Entities;
using LiveYourLife.Persistence.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace LiveYourLife.Persistence;

public class CalculationsheetRepository(SyntaxerrorsContext context) : ICalculationsheetRepository
{
    public async Task<Calculationsheet> Create(Calculationsheet sheet)
    {
        if (sheet.Id == Guid.Empty)
            sheet.Id = Guid.NewGuid();
        await context.Calculationsheets.AddAsync(sheet);
        await context.SaveChangesAsync();
        return sheet;
    }

    public async Task<Calculationsheet> GetCalculationsheet(Guid id)
    {
        return await context.Calculationsheets.FindAsync(id);
    }

    public async Task<Calculationsheet?> GetByPlayerId(Guid playerId)
    {
        return await context.Calculationsheets
            .Where(s => s.PlayerId == playerId)
            .FirstOrDefaultAsync();
    }

    public async Task Update(Calculationsheet calculationsheet)
    {
        context.Calculationsheets.Update(calculationsheet);

        await context.SaveChangesAsync();
    }
}

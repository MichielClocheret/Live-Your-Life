using System;
using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Services.Interfaces;
using LiveYourLife.Domain.Services.Mapping;
using LiveYourLife.Persistence.Interfaces;

namespace LiveYourLife.Domain.Services;

public class CalculationsheetService(ICalculationsheetRepository repo) : ICalculationsheetService
{
    public async Task<CalculationsheetReponseContract> Create(CalculationsheetRequestContract calculationsheetToMake)
    {
        if (calculationsheetToMake.PlayerId.HasValue)
        {
            var existing = await repo.GetByPlayerId(calculationsheetToMake.PlayerId.Value);
            if (existing != null) return existing.AsContract();
        }

        var entity = calculationsheetToMake.AsEntity();
        await repo.Create(entity);
        return entity.AsContract();
    }

    public async Task<CalculationsheetReponseContract> GetCalculationsheet(Guid id)
    {
        var result = await repo.GetCalculationsheet(id);
        return result.AsContract();
    }

    public async Task<CalculationsheetReponseContract?> GetByPlayerId(Guid playerId)
    {
        var result = await repo.GetByPlayerId(playerId);
        return result?.AsContract();
    }

    public async Task Update(UpdateCalculationsheetRequestContract req)
    {
        var existing = await repo.GetCalculationsheet(req.Id);
        if (existing == null) return;

        if (req.Name != null) existing.Name = req.Name;
        if (req.PlayerId.HasValue) existing.PlayerId = req.PlayerId;

        if (req.F1MonthlyNetSalary.HasValue) existing.F1MonthlyNetSalary = req.F1MonthlyNetSalary;
        if (req.F1Housingcost.HasValue) existing.F1Housingcost = req.F1Housingcost;
        if (req.F1OtherLivingExpenses.HasValue) existing.F1OtherLivingExpenses = req.F1OtherLivingExpenses;
        if (req.F1TsPurchaseamount.HasValue) existing.F1TsPurchaseamount = req.F1TsPurchaseamount;
        if (req.F1TsMonthlyCost.HasValue) existing.F1TsMonthlyCost = req.F1TsMonthlyCost;
        if (req.F1TsCarInsurance.HasValue) existing.F1TsCarInsurance = req.F1TsCarInsurance;
        if (req.F1InsFire.HasValue) existing.F1InsFire = req.F1InsFire;
        if (req.F1InsFamily.HasValue) existing.F1InsFamily = req.F1InsFamily;
        if (req.F1InsHospitalisation.HasValue) existing.F1InsHospitalisation = req.F1InsHospitalisation;
        if (req.F1InsAccident.HasValue) existing.F1InsAccident = req.F1InsAccident;
        if (req.F1Totalmonthlybalance.HasValue) existing.F1Totalmonthlybalance = req.F1Totalmonthlybalance;
        if (req.F1BudgetBalance1Month.HasValue) existing.F1BudgetBalance1Month = req.F1BudgetBalance1Month;
        if (req.F1StudentJobSave.HasValue) existing.F1StudentJobSave = req.F1StudentJobSave;
        if (req.F1FsParents.HasValue) existing.F1FsParents = req.F1FsParents;
        if (req.F1OneTimePurchaseCost.HasValue) existing.F1OneTimePurchaseCost = req.F1OneTimePurchaseCost;
        if (req.F1Subtotal.HasValue) existing.F1Subtotal = req.F1Subtotal;
        if (req.F1Total.HasValue) existing.F1Total = req.F1Total;

        if (req.F2PartnerMonthlySalary.HasValue) existing.F2PartnerMonthlySalary = req.F2PartnerMonthlySalary;
        if (req.F2MonthlySalary.HasValue) existing.F2MonthlySalary = req.F2MonthlySalary;
        if (req.F2Housingcost.HasValue) existing.F2Housingcost = req.F2Housingcost;
        if (req.F2OtherLivingExpenses.HasValue) existing.F2OtherLivingExpenses = req.F2OtherLivingExpenses;
        if (req.F2TsMonthlyCost.HasValue) existing.F2TsMonthlyCost = req.F2TsMonthlyCost;
        if (req.F2TsCarinsurance.HasValue) existing.F2TsCarinsurance = req.F2TsCarinsurance;
        if (req.F2TsPurchaseamount.HasValue) existing.F2TsPurchaseamount = req.F2TsPurchaseamount;
        if (req.F2InsFire.HasValue) existing.F2InsFire = req.F2InsFire;
        if (req.F2InsFamily.HasValue) existing.F2InsFamily = req.F2InsFamily;
        if (req.F2InsHospitalisation.HasValue) existing.F2InsHospitalisation = req.F2InsHospitalisation;
        if (req.F2InsAccident.HasValue) existing.F2InsAccident = req.F2InsAccident;
        if (req.F2FsParents.HasValue) existing.F2FsParents = req.F2FsParents;
        if (req.F2Startbudget.HasValue) existing.F2Startbudget = req.F2Startbudget;
        if (req.F2OneTimePurchaseCost.HasValue) existing.F2OneTimePurchaseCost = req.F2OneTimePurchaseCost;
        if (req.F2Subtotal.HasValue) existing.F2Subtotal = req.F2Subtotal;
        if (req.F2CurrentAccount.HasValue) existing.F2CurrentAccount = req.F2CurrentAccount;
        if (req.F2SavingsAccount.HasValue) existing.F2SavingsAccount = req.F2SavingsAccount;
        if (req.F2InvestmentFund.HasValue) existing.F2InvestmentFund = req.F2InvestmentFund;

        if (req.F3Subtotals.HasValue) existing.F3Subtotals = req.F3Subtotals;
        if (req.F3BudgetBalanceF2.HasValue) existing.F3BudgetBalanceF2 = req.F3BudgetBalanceF2;
        if (req.F3ImpactEc1.HasValue) existing.F3ImpactEc1 = req.F3ImpactEc1;
        if (req.F3ImpactEc2.HasValue) existing.F3ImpactEc2 = req.F3ImpactEc2;
        if (req.F3ImpactEc3.HasValue) existing.F3ImpactEc3 = req.F3ImpactEc3;
        if (req.F3Total4.HasValue) existing.F3Total4 = req.F3Total4;
        if (req.F3Returnsaving.HasValue) existing.F3Returnsaving = req.F3Returnsaving;
        if (req.F3ReturnInvesting.HasValue) existing.F3ReturnInvesting = req.F3ReturnInvesting;
        if (req.F3ImpactInflation.HasValue) existing.F3ImpactInflation = req.F3ImpactInflation;
        if (req.F3Total.HasValue) existing.F3Total = req.F3Total;

        await repo.Update(existing);
    }
}

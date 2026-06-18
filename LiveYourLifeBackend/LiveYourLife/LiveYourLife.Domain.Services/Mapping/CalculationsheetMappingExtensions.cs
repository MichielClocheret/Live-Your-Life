using System;
using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Persistence.Entities;

namespace LiveYourLife.Domain.Services.Mapping;

public static class CalculationsheetMappingExtensions
{
    public static Calculationsheet AsEntity(this UpdateCalculationsheetRequestContract contract)
    {
        return new Calculationsheet
        {
            Id = contract.Id,
            Name = contract.Name,
            PlayerId = contract.PlayerId,

            F1MonthlyNetSalary = contract.F1MonthlyNetSalary,
            F1Housingcost = contract.F1Housingcost,
            F1OtherLivingExpenses = contract.F1OtherLivingExpenses,
            F1TsPurchaseamount = contract.F1TsPurchaseamount,
            F1TsMonthlyCost = contract.F1TsMonthlyCost,
            F1TsCarInsurance = contract.F1TsCarInsurance,
            F1InsFire = contract.F1InsFire,
            F1InsFamily = contract.F1InsFamily,
            F1InsHospitalisation = contract.F1InsHospitalisation,
            F1InsAccident = contract.F1InsAccident,
            F1Totalmonthlybalance = contract.F1Totalmonthlybalance,
            F1BudgetBalance1Month = contract.F1BudgetBalance1Month,
            F1StudentJobSave = contract.F1StudentJobSave,
            F1FsParents = contract.F1FsParents,
            F1OneTimePurchaseCost = contract.F1OneTimePurchaseCost,
            F1Subtotal = contract.F1Subtotal,
            F1Total = contract.F1Total,

            F2PartnerMonthlySalary = contract.F2PartnerMonthlySalary,
            F2MonthlySalary = contract.F2MonthlySalary,
            F2Housingcost = contract.F2Housingcost,
            F2OtherLivingExpenses = contract.F2OtherLivingExpenses,
            F2TsMonthlyCost = contract.F2TsMonthlyCost,
            F2TsCarinsurance = contract.F2TsCarinsurance,
            F2TsPurchaseamount = contract.F2TsPurchaseamount,
            F2InsFire = contract.F2InsFire,
            F2InsFamily = contract.F2InsFamily,
            F2InsHospitalisation = contract.F2InsHospitalisation,
            F2InsAccident = contract.F2InsAccident,
            F2FsParents = contract.F2FsParents,
            F2Startbudget = contract.F2Startbudget,
            F2OneTimePurchaseCost = contract.F2OneTimePurchaseCost,
            F2Subtotal = contract.F2Subtotal,
            F2CurrentAccount = contract.F2CurrentAccount,
            F2SavingsAccount = contract.F2SavingsAccount,
            F2InvestmentFund = contract.F2InvestmentFund,

            F3Subtotals = contract.F3Subtotals,
            F3BudgetBalanceF2 = contract.F3BudgetBalanceF2,
            F3ImpactEc1 = contract.F3ImpactEc1,
            F3ImpactEc2 = contract.F3ImpactEc2,
            F3ImpactEc3 = contract.F3ImpactEc3,
            F3Total4 = contract.F3Total4,
            F3Returnsaving = contract.F3Returnsaving,
            F3ReturnInvesting = contract.F3ReturnInvesting,
            F3ImpactInflation = contract.F3ImpactInflation,
            F3Total = contract.F3Total
        };
    }

    public static CalculationsheetReponseContract AsContract(this Calculationsheet entity)
    {
        return new CalculationsheetReponseContract
        {
            Id = entity.Id,
            Name = entity.Name,
            PlayerId = entity.PlayerId,

            F1MonthlyNetSalary = entity.F1MonthlyNetSalary,
            F1Housingcost = entity.F1Housingcost,
            F1OtherLivingExpenses = entity.F1OtherLivingExpenses,
            F1TsPurchaseamount = entity.F1TsPurchaseamount,
            F1TsMonthlyCost = entity.F1TsMonthlyCost,
            F1TsCarInsurance = entity.F1TsCarInsurance,
            F1InsFire = entity.F1InsFire,
            F1InsFamily = entity.F1InsFamily,
            F1InsHospitalisation = entity.F1InsHospitalisation,
            F1InsAccident = entity.F1InsAccident,
            F1Totalmonthlybalance = entity.F1Totalmonthlybalance,
            F1BudgetBalance1Month = entity.F1BudgetBalance1Month,
            F1StudentJobSave = entity.F1StudentJobSave,
            F1FsParents = entity.F1FsParents,
            F1OneTimePurchaseCost = entity.F1OneTimePurchaseCost,
            F1Subtotal = entity.F1Subtotal,
            F1Total = entity.F1Total,

            F2PartnerMonthlySalary = entity.F2PartnerMonthlySalary,
            F2MonthlySalary = entity.F2MonthlySalary,
            F2Housingcost = entity.F2Housingcost,
            F2OtherLivingExpenses = entity.F2OtherLivingExpenses,
            F2TsMonthlyCost = entity.F2TsMonthlyCost,
            F2TsCarinsurance = entity.F2TsCarinsurance,
            F2TsPurchaseamount = entity.F2TsPurchaseamount,
            F2InsFire = entity.F2InsFire,
            F2InsFamily = entity.F2InsFamily,
            F2InsHospitalisation = entity.F2InsHospitalisation,
            F2InsAccident = entity.F2InsAccident,
            F2FsParents = entity.F2FsParents,
            F2Startbudget = entity.F2Startbudget,
            F2OneTimePurchaseCost = entity.F2OneTimePurchaseCost,
            F2Subtotal = entity.F2Subtotal,
            F2CurrentAccount = entity.F2CurrentAccount,
            F2SavingsAccount = entity.F2SavingsAccount,
            F2InvestmentFund = entity.F2InvestmentFund,

            F3Subtotals = entity.F3Subtotals,
            F3BudgetBalanceF2 = entity.F3BudgetBalanceF2,
            F3ImpactEc1 = entity.F3ImpactEc1,
            F3ImpactEc2 = entity.F3ImpactEc2,
            F3ImpactEc3 = entity.F3ImpactEc3,
            F3Total4 = entity.F3Total4,
            F3Returnsaving = entity.F3Returnsaving,
            F3ReturnInvesting = entity.F3ReturnInvesting,
            F3ImpactInflation = entity.F3ImpactInflation,
            F3Total = entity.F3Total
        };
    }

    public static Calculationsheet AsEntity(this CalculationsheetRequestContract contract)
    {
        return new Calculationsheet
        {
            Id = Guid.NewGuid(),
            Name = contract.Name,
            PlayerId = contract.PlayerId,

            F1MonthlyNetSalary = contract.F1MonthlyNetSalary,
            F1Housingcost = contract.F1Housingcost,
            F1OtherLivingExpenses = contract.F1OtherLivingExpenses,
            F1TsPurchaseamount = contract.F1TsPurchaseamount,
            F1TsMonthlyCost = contract.F1TsMonthlyCost,
            F1TsCarInsurance = contract.F1TsCarInsurance,
            F1InsFire = contract.F1InsFire,
            F1InsFamily = contract.F1InsFamily,
            F1InsHospitalisation = contract.F1InsHospitalisation,
            F1InsAccident = contract.F1InsAccident,
            F1Totalmonthlybalance = contract.F1Totalmonthlybalance,
            F1BudgetBalance1Month = contract.F1BudgetBalance1Month,
            F1StudentJobSave = contract.F1StudentJobSave,
            F1FsParents = contract.F1FsParents,
            F1OneTimePurchaseCost = contract.F1OneTimePurchaseCost,
            F1Subtotal = contract.F1Subtotal,
            F1Total = contract.F1Total,

            F2PartnerMonthlySalary = contract.F2PartnerMonthlySalary,
            F2MonthlySalary = contract.F2MonthlySalary,
            F2Housingcost = contract.F2Housingcost,
            F2OtherLivingExpenses = contract.F2OtherLivingExpenses,
            F2TsMonthlyCost = contract.F2TsMonthlyCost,
            F2TsCarinsurance = contract.F2TsCarinsurance,
            F2TsPurchaseamount = contract.F2TsPurchaseamount,
            F2InsFire = contract.F2InsFire,
            F2InsFamily = contract.F2InsFamily,
            F2InsHospitalisation = contract.F2InsHospitalisation,
            F2InsAccident = contract.F2InsAccident,
            F2FsParents = contract.F2FsParents,
            F2Startbudget = contract.F2Startbudget,
            F2OneTimePurchaseCost = contract.F2OneTimePurchaseCost,
            F2Subtotal = contract.F2Subtotal,
            F2CurrentAccount = contract.F2CurrentAccount,
            F2SavingsAccount = contract.F2SavingsAccount,
            F2InvestmentFund = contract.F2InvestmentFund,

            F3Subtotals = contract.F3Subtotals,
            F3BudgetBalanceF2 = contract.F3BudgetBalanceF2,
            F3ImpactEc1 = contract.F3ImpactEc1,
            F3ImpactEc2 = contract.F3ImpactEc2,
            F3ImpactEc3 = contract.F3ImpactEc3,
            F3Total4 = contract.F3Total4,
            F3Returnsaving = contract.F3Returnsaving,
            F3ReturnInvesting = contract.F3ReturnInvesting,
            F3ImpactInflation = contract.F3ImpactInflation,
            F3Total = contract.F3Total
        };
    }
}

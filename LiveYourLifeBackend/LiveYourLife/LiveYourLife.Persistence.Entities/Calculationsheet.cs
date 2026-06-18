using System;
using System.Collections.Generic;

namespace LiveYourLife.Persistence.Entities;

public class Calculationsheet
{
    public Guid Id { get; set; }

    public string? Name { get; set; }

    public Guid? PlayerId { get; set; }

    public decimal? F1MonthlyNetSalary { get; set; }

    public decimal? F1Housingcost { get; set; }

    public decimal? F1OtherLivingExpenses { get; set; }

    public decimal? F1TsPurchaseamount { get; set; }

    public decimal? F1TsMonthlyCost { get; set; }

    public decimal? F1TsCarInsurance { get; set; }

    public decimal? F1InsFire { get; set; }

    public decimal? F1InsFamily { get; set; }

    public decimal? F1InsHospitalisation { get; set; }

    public decimal? F1InsAccident { get; set; }

    public decimal? F1Totalmonthlybalance { get; set; }

    public decimal? F1BudgetBalance1Month { get; set; }

    public decimal? F1StudentJobSave { get; set; }

    public decimal? F1FsParents { get; set; }

    public decimal? F1OneTimePurchaseCost { get; set; }

    public decimal? F1Subtotal { get; set; }

    public decimal? F1Total { get; set; }

    public decimal? F2PartnerMonthlySalary { get; set; }

    public decimal? F2MonthlySalary { get; set; }

    public decimal? F2Housingcost { get; set; }

    public decimal? F2OtherLivingExpenses { get; set; }

    public decimal? F2TsMonthlyCost { get; set; }

    public decimal? F2TsCarinsurance { get; set; }

    public decimal? F2TsPurchaseamount { get; set; }

    public decimal? F2InsFire { get; set; }

    public decimal? F2InsFamily { get; set; }

    public decimal? F2InsHospitalisation { get; set; }

    public decimal? F2InsAccident { get; set; }

    public decimal? F2FsParents { get; set; }

    public decimal? F2Startbudget { get; set; }

    public decimal? F2OneTimePurchaseCost { get; set; }

    public decimal? F2Subtotal { get; set; }

    public decimal? F2CurrentAccount { get; set; }

    public decimal? F2SavingsAccount { get; set; }

    public decimal? F2InvestmentFund { get; set; }

    public decimal? F3Subtotals { get; set; }

    public decimal? F3BudgetBalanceF2 { get; set; }

    public decimal? F3ImpactEc1 { get; set; }

    public decimal? F3ImpactEc2 { get; set; }

    public decimal? F3ImpactEc3 { get; set; }

    public decimal? F3Total4 { get; set; }

    public decimal? F3Returnsaving { get; set; }

    public decimal? F3ReturnInvesting { get; set; }

    public decimal? F3ImpactInflation { get; set; }

    public decimal? F3Total { get; set; }

    public Player? Player { get; set; }
}

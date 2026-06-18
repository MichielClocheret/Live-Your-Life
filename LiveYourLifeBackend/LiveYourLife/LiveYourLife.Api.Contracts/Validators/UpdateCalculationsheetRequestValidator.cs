using System;
using FluentValidation;
using LiveYourLife.Api.Contracts.RequestContracts;

namespace LiveYourLife.Api.Contracts.Validators;

public class UpdateCalculationsheetRequestValidator
    : AbstractValidator<UpdateCalculationsheetRequestContract>
{
    public UpdateCalculationsheetRequestValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.Name).NotEmpty();
        RuleFor(x => x.PlayerId).NotEmpty();

        // F1
        RuleFor(x => x.F1MonthlyNetSalary)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1MonthlyNetSalary.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1Housingcost)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1Housingcost.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1OtherLivingExpenses)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1OtherLivingExpenses.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1TsPurchaseamount)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1TsPurchaseamount.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1TsMonthlyCost)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1TsMonthlyCost.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1TsCarInsurance)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1TsCarInsurance.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1InsFire)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1InsFire.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1InsFamily)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1InsFamily.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1InsHospitalisation)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1InsHospitalisation.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1InsAccident)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1InsAccident.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1Totalmonthlybalance)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1Totalmonthlybalance.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1BudgetBalance1Month)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1BudgetBalance1Month.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1StudentJobSave)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1StudentJobSave.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1FsParents)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1FsParents.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1OneTimePurchaseCost)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1OneTimePurchaseCost.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1Subtotal)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1Subtotal.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F1Total)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F1Total.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");

        // F2
        RuleFor(x => x.F2PartnerMonthlySalary)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2PartnerMonthlySalary.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2MonthlySalary)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2MonthlySalary.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2Housingcost)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2Housingcost.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2OtherLivingExpenses)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2OtherLivingExpenses.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2TsMonthlyCost)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2TsMonthlyCost.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2TsCarinsurance)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2TsCarinsurance.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2TsPurchaseamount)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2TsPurchaseamount.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2InsFire)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2InsFire.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2InsFamily)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2InsFamily.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2InsHospitalisation)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2InsHospitalisation.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2InsAccident)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2InsAccident.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2FsParents)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2FsParents.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2Startbudget)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2Startbudget.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2OneTimePurchaseCost)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2OneTimePurchaseCost.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2Subtotal)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2Subtotal.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2CurrentAccount)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2CurrentAccount.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2SavingsAccount)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2SavingsAccount.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F2InvestmentFund)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F2InvestmentFund.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");

        // F3
        RuleFor(x => x.F3Subtotals)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F3Subtotals.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F3BudgetBalanceF2)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F3BudgetBalanceF2.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F3Total4)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F3Total4.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F3ReturnInvesting)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F3ReturnInvesting.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F3ImpactInflation)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F3ImpactInflation.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
        RuleFor(x => x.F3Total)
            .GreaterThanOrEqualTo(0)
            .When(x => x.F3Total.HasValue)
            .WithMessage("{PropertyName} must be greater than or equal to 0");
    }
}

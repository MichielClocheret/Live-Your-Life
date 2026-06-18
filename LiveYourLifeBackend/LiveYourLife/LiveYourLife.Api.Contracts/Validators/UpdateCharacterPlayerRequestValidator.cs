using System;
using FluentValidation;
using LiveYourLife.Api.Contracts.RequestContracts;

namespace LiveYourLife.Api.Contracts.Validators;

public class UpdateCharacterPlayerRequestValidator
    : AbstractValidator<UpdateCharacterPlayerRequestContract>
{
    public UpdateCharacterPlayerRequestValidator()
    {
        RuleFor(x => x.Id).NotEmpty();
        RuleFor(x => x.PlayerId).NotEmpty();
        RuleFor(x => x.Name).NotEmpty();
        RuleFor(x => x.Degree).NotEmpty();
        RuleFor(x => x.Interest1).NotEmpty();
        RuleFor(x => x.Interest2).NotEmpty();
        RuleFor(x => x.FamilyInfo).NotEmpty();
        RuleFor(x => x.DreamInfo).NotEmpty();
        RuleFor(x => x.Phase1Factor).NotEmpty();
        RuleFor(x => x.Phase2Factor).NotEmpty();
        RuleFor(x => x.Job).NotEmpty().MaximumLength(30);
        RuleFor(x => x.F1GrossMonthly)
            .GreaterThan(0)
            .When(x => x.F1GrossMonthly.HasValue)
            .WithMessage("{PropetyName} has to be greater than 0.");
        RuleFor(x => x.F1NetMonthly)
            .GreaterThan(0)
            .When(x => x.F1NetMonthly.HasValue)
            .WithMessage("{PropetyName} has to be greater than 0.");
        RuleFor(x => x.F2GrossMonthly)
            .GreaterThan(0)
            .When(x => x.F2GrossMonthly.HasValue)
            .WithMessage("{PropetyName} has to be greater than 0.");
        RuleFor(x => x.F2NetMonthly)
            .GreaterThan(0)
            .When(x => x.F2NetMonthly.HasValue)
            .WithMessage("{PropetyName} has to be greater than 0.");
        RuleFor(x => x.NetPension)
            .GreaterThan(0)
            .When(x => x.NetPension.HasValue)
            .WithMessage("{PropetyName} has to be greater than 0.");
        RuleFor(x => x.NumberChildren)
            .GreaterThanOrEqualTo(0)
            .When(x => x.NumberChildren.HasValue)
            .WithMessage("{PropetyName} has to be equal or greater than 0.");
        RuleFor(x => x.SupportPartnerParents)
            .GreaterThan(0)
            .When(x => x.SupportPartnerParents.HasValue)
            .WithMessage("{PropetyName} has to be greater than 0.");
        RuleFor(x => x.SfEducationTraining)
            .GreaterThanOrEqualTo(0)
            .When(x => x.SfEducationTraining.HasValue)
            .WithMessage("{PropetyName} has to be equal or greater than 0.");
        RuleFor(x => x.SfFamilyTime)
            .GreaterThanOrEqualTo(0)
            .When(x => x.SfFamilyTime.HasValue)
            .WithMessage("{PropetyName} has to be equal or greater than 0.");
        RuleFor(x => x.SfHealthyLiving)
            .GreaterThanOrEqualTo(0)
            .When(x => x.SfHealthyLiving.HasValue)
            .WithMessage("{PropetyName} has to be equal or greater than 0.");
        RuleFor(x => x.SfSocialLife)
            .GreaterThanOrEqualTo(0)
            .When(x => x.SfSocialLife.HasValue)
            .WithMessage("{PropetyName} has to be equal or greater than 0.");
        RuleFor(x => x.SfStudentjobSave)
            .GreaterThanOrEqualTo(0)
            .When(x => x.SfStudentjobSave.HasValue)
            .WithMessage("{PropetyName} has to be equal or greater than 0.");
        RuleFor(x => x.SfStudentjobSpend)
            .GreaterThanOrEqualTo(0)
            .When(x => x.SfStudentjobSpend.HasValue)
            .WithMessage("{PropetyName} has to be equal or greater than 0.");
        RuleFor(x => x.SfVolunteerwork)
            .GreaterThanOrEqualTo(0)
            .When(x => x.SfVolunteerwork.HasValue)
            .WithMessage("{PropetyName} has to be equal or greater than 0.");


    }
}

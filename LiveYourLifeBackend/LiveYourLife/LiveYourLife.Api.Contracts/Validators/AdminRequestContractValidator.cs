using System;
using FluentValidation;

namespace LiveYourLife.Api.Contracts.Validators;

public class AdminRequestContractValidator : AbstractValidator<AdminRequestContract>
{
    public AdminRequestContractValidator()
    {
        RuleFor(x => x.Email).NotEmpty().EmailAddress();

        RuleFor(x => x.Password).NotEmpty().MinimumLength(8);

        RuleFor(x => x.School).NotEmpty().MaximumLength(200);

        RuleFor(x => x.Age).InclusiveBetween(18, 99);
    }
}

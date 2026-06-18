using System;
using FluentValidation;
using LiveYourLife.Api.Contracts.RequestContracts;

namespace LiveYourLife.Api.Contracts.Validators;

public class TeamRequestValidator : AbstractValidator<TeamRequestContract>
{
    public TeamRequestValidator()
    {
        RuleFor(x => x.Name).MaximumLength(12);
    }
}

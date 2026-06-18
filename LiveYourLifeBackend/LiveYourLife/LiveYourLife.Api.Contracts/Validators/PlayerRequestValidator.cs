using System;
using FluentValidation;
using LiveYourLife.Api.Contracts.RequestContracts;

namespace LiveYourLife.Api.Contracts.Validators;

public class PlayerRequestValidator : AbstractValidator<PlayerRequestContract>
{
    public PlayerRequestValidator()
    {
        RuleFor(x => x.Name).MaximumLength(25).NotEmpty();
        RuleFor(x => x.InvestorsProfile).InclusiveBetween(0, 50);

        RuleFor(x => x.TeamId).NotEmpty().WithMessage("Team id cannot be empty");
    }
}

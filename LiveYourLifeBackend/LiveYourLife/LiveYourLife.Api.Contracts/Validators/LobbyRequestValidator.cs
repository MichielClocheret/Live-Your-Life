using System;
using FluentValidation;
using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Domain.Model;

namespace LiveYourLife.Api.Contracts.Validators;

public class LobbyRequestValidator : AbstractValidator<LobbyRequest>
{
    public LobbyRequestValidator()
    {
        RuleFor(x => x.HostId).NotEmpty();
        RuleFor(x => x.CurrentPhase).IsInEnum();
        RuleFor(x => x.AgeGroup).InclusiveBetween(14, 99);
        RuleFor(x => x.SchoolName).NotEmpty().MaximumLength(50);
        RuleFor(x => x.StartTime).LessThan(x => x.EndTime);
        RuleFor(x => x.EndTime).GreaterThan(x => x.StartTime);
    }
}

using System;

namespace LiveYourLife.Api.Contracts.RequestContracts;

public class UpdateInvestorsprofileRequestContract
{
    public Guid PlayerId { get; set; }

    public int Score { get; set; }
}

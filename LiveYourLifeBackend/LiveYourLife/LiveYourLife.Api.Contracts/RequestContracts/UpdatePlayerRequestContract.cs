using System;

namespace LiveYourLife.Api.Contracts.RequestContracts;

public class UpdatePlayerRequestContract
{
    public Guid PlayerId { get; set; }
    public string Name { get; set; }
    public int? InvestorProfile { get; set; }
    public Guid TeamId { get; set; }
}

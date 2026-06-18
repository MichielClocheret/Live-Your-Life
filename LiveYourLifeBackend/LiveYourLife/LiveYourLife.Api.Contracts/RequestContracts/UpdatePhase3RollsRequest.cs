using System;

namespace LiveYourLife.Api.Contracts.RequestContracts;

public class UpdatePhase3RollsRequest
{
    public Guid PlayerId { get; set; }
    public int? NumberChildren { get; set; }
    public decimal? SupportPartnerParents { get; set; }
}

using System;

namespace LiveYourLife.Api.Contracts.RequestContracts;

public class UpdateTeamIdRequest
{
    public Guid PlayerId { get; set; }

    public Guid TeamId { get; set; }
}

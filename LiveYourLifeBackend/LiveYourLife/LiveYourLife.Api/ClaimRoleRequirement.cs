using System;
using Microsoft.AspNetCore.Authorization;

namespace LiveYourLife.Api;

public class ClaimRoleRequirement : IAuthorizationRequirement
{
    public string Claim { get; }
    public string Role { get; }

    public ClaimRoleRequirement(string claim, string role)
    {
        Claim = claim;
        Role = role;
    }
}

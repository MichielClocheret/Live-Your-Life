using System;
using System.Security.Claims;
using Duende.IdentityServer.Extensions;
using Duende.IdentityServer.Models;
using Duende.IdentityServer.Services;
using IdentityModel;
using LiveYourLife.IdentityServer.Models;
using Microsoft.AspNetCore.Identity;

namespace LiveYourLife.IdentityServer;

public class ProfileService : IProfileService
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly IUserClaimsPrincipalFactory<ApplicationUser> _claimsFactory;

    public ProfileService(UserManager<ApplicationUser> userManager,
                          IUserClaimsPrincipalFactory<ApplicationUser> claimsFactory)
    {
        _userManager = userManager;
        _claimsFactory = claimsFactory;
    }

    public async Task GetProfileDataAsync(ProfileDataRequestContext context)
    {
        var userId = context.Subject.GetSubjectId();
        var user = await _userManager.FindByIdAsync(userId);

        var principal = await _claimsFactory.CreateAsync(user);
        var claims = principal.Claims.ToList();

        // AspNetUserRoles in de bestaande lijst van claims duwen.
        var roles = await _userManager.GetRolesAsync(user);
        claims.AddRange(roles.Select(r => new Claim(JwtClaimTypes.Role, r)));

        // Add custom API claims (read/write)
        if (await _userManager.IsInRoleAsync(user, "Admin"))
        {
            claims.Add(new Claim("LiveYourLife.Api.All", "true"));
        }
        claims.Add(new Claim("LiveYourLife.Api.Read", "true"));
        
        // Alles uit de bestaande lijst wippen dat niet gevraagd werd. 
        // In principe vragen wij alles impliciet door de verschillende identityresource scopes mee te geven.
        claims = claims.Where(c => context.RequestedClaimTypes.Contains(c.Type)).ToList();
        context.IssuedClaims = claims;
    }

    public async Task IsActiveAsync(IsActiveContext context)
    {
        var userId = context.Subject.GetSubjectId();
        context.IsActive = await _userManager.FindByIdAsync(userId) is not null;
    }

}

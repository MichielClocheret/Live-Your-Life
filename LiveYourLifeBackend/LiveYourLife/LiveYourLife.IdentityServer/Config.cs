using Duende.IdentityServer;
using Duende.IdentityServer.Models;
using IdentityModel;

namespace LiveYourLife.IdentityServer;

public static class Config
{
    public static IEnumerable<IdentityResource> IdentityResources =>
        new IdentityResource[]
        {
            new IdentityResources.OpenId(),
            new IdentityResources.Profile(),
            new IdentityResource(
                name: "roles", 
                userClaims: new[] {JwtClaimTypes.Role}
            )
        };

    public static IEnumerable<ApiScope> ApiScopes =>
        new ApiScope[]
        {
            new ApiScope("LiveYourLife.Api.All", userClaims: new[] { "LiveYourLife.Api.All" }),
            new ApiScope("LiveYourLife.Api.Read", userClaims: new[] { "LiveYourLife.Api.Read" })
        };

    public static IEnumerable<Client> Clients =>
        new Client[]
        {
            // m2m client credentials flow client
            new Client
            {
                ClientId = "postman-client",
                ClientName = "Postman",

                AllowedGrantTypes = GrantTypes.ClientCredentials,
                ClientSecrets = { new Secret("TestGeheim".Sha256()) },

                AllowedScopes = { "LiveYourLife.Api.All", "LiveYourLife.Api.Read" }
            },

            new Client {
            ClientId = "webapp-client",
            ClientSecrets = { new Secret("webapp-secret".Sha256()) },
            AllowedGrantTypes = GrantTypes.Code,
            AllowedScopes = {
                IdentityServerConstants.StandardScopes.OpenId,
                IdentityServerConstants.StandardScopes.Profile,
                "roles",
                "LiveYourLife.Api.All",
                "LiveYourLife.Api.Read",
            },
            RedirectUris = { "http://localhost:5173/" },
            PostLogoutRedirectUris = { "http://localhost:5173/" },
            AllowedCorsOrigins = { "http://localhost:5173" }
            }
    };
}

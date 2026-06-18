using Duende.IdentityModel.Client;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;

namespace LiveYourLife.Api
{
    public class LiveYourLifeDocentOrAdminAuthHandler : AuthorizationHandler<DocentOrAdminRequirement>
    {
        private readonly IHttpContextAccessor _httpContextAccessor;

        public LiveYourLifeDocentOrAdminAuthHandler(IHttpContextAccessor httpContextAccessor)
        {
            _httpContextAccessor = httpContextAccessor;
        }

        protected override Task HandleRequirementAsync(
            AuthorizationHandlerContext context,
            DocentOrAdminRequirement requirement)
        {
            var claims = context.User.Claims.ToList();

            var hasDocentScope = claims.Exists(c => c.Value == requirement.DocentClaim);
            var hasAdminScope = claims.Exists(c => c.Value == requirement.AdminClaim);

            if (!hasDocentScope && !hasAdminScope)
            {
                context.Fail();
            }

            else
            {
                var userId = claims.FirstOrDefault(c => c.Type == "sub")?.Value;

                if (userId is not null)
                {
                    var client = new HttpClient();
                    var disco = client
                        .GetDiscoveryDocumentAsync("https://localhost:5001").Result;

                    var token = _httpContextAccessor
                        .HttpContext.GetTokenAsync("access_token").Result;

                    var request = new UserInfoRequest
                    {
                        Address = disco.UserInfoEndpoint,
                        Token = token,
                    };

                    var userInfo = client.GetUserInfoAsync(request).Result;

                    var isDocent = userInfo.Claims.ToList()
                        .Exists(c => c.Type == "role" && c.Value == requirement.DocentRole);

                    var isAdmin = userInfo.Claims.ToList()
                        .Exists(c => c.Type == "role" && c.Value == requirement.AdminRole);

                    if ((hasDocentScope && isDocent) || (hasAdminScope && isAdmin))
                    {
                        context.Succeed(requirement);
                    }
                    else
                    {
                        context.Fail();
                    }
                }
                else
                {
                    context.Succeed(requirement);
                }
            }

            return Task.CompletedTask;
        }
    }
}

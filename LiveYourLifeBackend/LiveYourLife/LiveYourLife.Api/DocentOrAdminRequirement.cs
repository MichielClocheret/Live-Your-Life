using Microsoft.AspNetCore.Authorization;

namespace LiveYourLife.Api
{
    public class DocentOrAdminRequirement : IAuthorizationRequirement
    {
        public string DocentClaim { get; }
        public string DocentRole { get; }

        public string AdminClaim { get; }
        public string AdminRole { get; }

        public DocentOrAdminRequirement(string docentClaim, string docentRole, string adminClaim, string adminRole)
        {
            DocentClaim = docentClaim;
            DocentRole = docentRole;
            AdminClaim = adminClaim;
            AdminRole = adminRole;
        }
    }
}

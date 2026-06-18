using System.Security.Claims;
using Duende.IdentityServer.Models;
using IdentityModel;
using LiveYourLife.IdentityServer.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace LiveYourLife.IdentityServer.Controllers;

[ApiController]
[Route("identity/users")]
public class UserController(UserManager<ApplicationUser> userManager) : ControllerBase
{
    private readonly UserManager<ApplicationUser> _userManager = userManager;

    public record CreateUserRequest(string Email, string Password, string Role);

    [HttpPost("create")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> CreateUser([FromBody] CreateUserRequest req)
    {
        var user = new ApplicationUser
        {
            UserName = req.Email,
            Email = req.Email,
            EmailConfirmed = true
        };

        var result = await _userManager.CreateAsync(user, req.Password);
        if (!result.Succeeded)
            return BadRequest(result.Errors);

        await _userManager.AddToRoleAsync(user, req.Role);

        return Ok(new
        {
            Message = "User created",
            User = user.Email,
            Role = req.Role
        });
    }

    [HttpGet("{userId}/roles")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetUserRoles(string userId)
    {
        var user = await _userManager.FindByIdAsync(userId);
        if (user == null)
            return NotFound("User not found");

        var roles = await _userManager.GetRolesAsync(user);

        return Ok(new
        {
            User = user.Email,
            Roles = roles
        });
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public IActionResult GetAllUsers()
    {
        var users = _userManager.Users.Select(u => new {
            u.Id,
            u.Email
        }).ToList();

        return Ok(users);
    }

}

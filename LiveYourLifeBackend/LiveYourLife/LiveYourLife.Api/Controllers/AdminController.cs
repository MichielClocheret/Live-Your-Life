using LiveYourLife.Domain.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net.Http;
[ApiController]
[Route("api/admins")]
public class AdminController(IAdminService adminService, IEmailSenderService emailSender, IHttpClientFactory httpClientFactory) : ControllerBase
{
    [HttpPost]
   // [Authorize(Roles = "Admin")]
    public async Task <ActionResult<AdminResponseContract>> CreateDocent([FromBody] AdminRequestContract adminToMake)
    {
        var createdAdmin = adminService.Create(adminToMake);

        var client = httpClientFactory.CreateClient("IdentityServer");

        var body = new
        {
            Email = adminToMake.Email,
            Password = adminToMake.Password,
            Role = "Docent"
        };

        var response = await client.PostAsJsonAsync("identity/users/create", body);

        if (!response.IsSuccessStatusCode)
        {
            var errorText = await response.Content.ReadAsStringAsync();
            return BadRequest("IdentityServer error: " + errorText);
        }

        string bodyEmail = adminService.DocentCreationEmail(adminToMake.Email, adminToMake.Password);

        emailSender.SendEmail(adminToMake.Email, "Account gemaakt voor LiveYourLife de game", bodyEmail);

        return CreatedAtAction(nameof(CreateDocent), new { id = createdAdmin.Id }, createdAdmin);
    }


    [HttpGet("{id}")]
   // [Authorize(Roles = "Admin")]
    public ActionResult<AdminResponseContract> GetAdminById([FromRoute] Guid id)
    {
        var admin = adminService.GetById(id);
        if (admin == null)
        {
            return NotFound();
        }
        return Ok(admin);
    }
}
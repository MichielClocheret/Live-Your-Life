using System.Dynamic;
using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Services;
using LiveYourLife.Domain.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[Route("api/lobbies")]
// [Authorize]
[ApiController]
public class LobbiesController(IlobbyService service, IGameService gameService, ITeamService teamService) : ControllerBase
{
    [HttpPost]
    // [Authorize(Policy = "DocentOrAdmin")]
    public IActionResult CreateLobby(LobbyRequest lobbyRequest)
    {
        var id = service.CreateLobby(lobbyRequest);
        return Ok(id);
        // return CreatedAtAction(nameof(GetLobby), new { id = id }, lobbyRequest);
    }

    [HttpGet("{id}")]
    //[Authorize(Policy = "AdminOnly")]
    public async Task<IActionResult> GetLobby([FromRoute] Guid id)
    {
        var lobby = await service.GetLobby(id);

        if (lobby is null)
            return NotFound();

        return Ok(lobby);
    }

    [HttpPost("join")]
    public async Task<ActionResult<LobbyResponse>> JoinLobby([FromBody] JoinLobbyRequest request)
    {
        var lobby = await service.JoinLobby(request.GameCode);

        if (lobby == null)
            return Unauthorized("Invalid game code");

        return Ok(lobby.Id);
    }

    [HttpPost("{id}/phase")]
    public async Task<IActionResult> ChangePhase(
        Guid id,
        [FromBody] ChangeGamePhaseRequestContract request
    )
    {
        var success = await service.ChangePhase(id, request.UserId, request.NewPhase);

        if (!success)
            return Forbid("You are not allowed to change the gamephase!");

        return Ok();
    }

    [HttpPost("{id}/personas")]
    public async Task<IActionResult> GivePersonas(Guid id)
    {
        await gameService.GeefPersonaAanElkePlayer_InElkTeam_InLobby(id);
        return Ok(new { success = true });
    }

    [HttpGet("{lobbyId}/endscreen")]
    public async Task<ActionResult<IEnumerable<TeamResponseContract>>> GetEndScreen([FromRoute] Guid lobbyId)
    {
        var teams = await teamService.GetAllAsync(lobbyId);
        return Ok(teams);
    }
}

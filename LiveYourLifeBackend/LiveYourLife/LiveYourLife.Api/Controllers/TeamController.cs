using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace LiveYourLife.Api.Controllers
{
    [ApiController]
    [Route("api/lobbies/{lobbyId}/teams")]

    public class TeamController(ITeamService service) : ControllerBase
    {
        /*export async function addPlayerToTeam(lobbyId: string, teamId: string, player: any) {
    const url = `${API_BASE_URL}/${lobbyId}/teams/${teamId}/players`;
         * 
         */

        [HttpGet]
        public async Task<ActionResult<List<TeamResponseContract>>> GetTeamsInLObby([FromRoute] Guid lobbyId)
        {
            var result = await service.GetAllAsync(lobbyId);
            return Ok(result);
        }

        [HttpPost]
        public async Task<ActionResult> CreateTeamAsync([FromRoute] Guid lobbyId, [FromBody] TeamRequestContract request)
        {
            var result = await service.CreateTeamAsync(lobbyId, request);

            if (result is null)
                return NotFound();


            return Ok(result.Id);
        }


        [HttpPost("default")]
        public async Task<ActionResult<List<TeamResponseContract>>> CreateDefaultTeams([FromRoute] Guid lobbyId)
        {
            var result = await service.CreateDefaultTeamsAtGameStartAsync(lobbyId);
            return Ok(result);
        }

        [HttpPatch]

        public async Task<ActionResult> UpdateTeamAsync(TeamRequestContract contract)
        {

            var teamUpdate = await service.UpdateAsync(contract);

            return Ok(teamUpdate);
        }

        [HttpPost("{teamId}/players")]
        public async Task<ActionResult<PlayerResponseContract>> AddPlayer([FromRoute] Guid lobbyId, [FromRoute] Guid teamId, [FromBody] PlayerRequestContract request)
        {
            var result = await service.AddPlayer(request, lobbyId, teamId);
            return Ok(result);
        }
    }

}

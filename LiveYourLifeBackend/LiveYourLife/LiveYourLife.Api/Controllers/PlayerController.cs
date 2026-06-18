using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Services.Interfaces;
using LiveYourLife.Persistence.Entities;
using Microsoft.AspNetCore.Mvc;

namespace LiveYourLife.Api.Controllers
{
    [ApiController]
    [Route("api/players")]
    public class PlayerController(IPlayerService _playerService) : ControllerBase
    {
        [HttpGet("{playerId}")]
        public async Task<ActionResult<PlayerResponseContract>> GetPlayerById(
            [FromRoute] Guid playerId
        )
        {
            var result = await _playerService.GetByIdAsync(playerId);
            if (result == null)
                return NotFound();
            return Ok(result);
        }

        [HttpPatch("update-team")]
        public async Task<IActionResult> UpdatePlayerTeamId([FromBody] UpdateTeamIdRequest contract)
        {
            var result = await _playerService.UpdateTeamIdAsync(contract);

            if (result is null)
                return NotFound();

            return Ok(result);
        }

        [HttpPatch("investor-profile")]
        public async Task<ActionResult> UpdatePlayer(
            [FromBody] UpdateInvestorsprofileRequestContract contract
        )
        {
            try
            {
                var result = await _playerService.UpdateInvestorsProfileScore(contract);
                return Ok(result);
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
        }

        [HttpPatch("updatesf")]
        public async Task<IActionResult> UpdatePlayerSF(
            [FromBody] UpdatePlayerCharacterSFRequest contract
        )
        {
            var result = await _playerService.UpdatePlayerSF(contract);

            if (result is null)
                return NotFound();

            return Ok(result);
        }

        [HttpPatch("phase3rolls")]
        public async Task<IActionResult> UpdatePhase3Rolls(
            [FromBody] UpdatePhase3RollsRequest contract
        )
        {
            try
            {
                await _playerService.UpdatePhase3Rolls(contract);
                return NoContent();
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
        }
    }
}

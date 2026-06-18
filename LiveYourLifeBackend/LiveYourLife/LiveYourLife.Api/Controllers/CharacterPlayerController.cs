using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Services.Interfaces;
using LiveYourLife.Domain.Services.Mapping;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace LiveYourLife.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CharacterPlayerController(ICharacterPlayerService _characterPlayerService) : ControllerBase
    {
        [HttpGet("{playerId:guid}")]
        public async Task<ActionResult<CharacterPlayerResponseContract>> GetCharacterPlayer(Guid playerId)
        {
            try
            {
                var player = await _characterPlayerService.GetByPlayerIdAsync(playerId);

                var characterPlayer = player.AsContract();
                return Ok(characterPlayer);
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }

        }

        [HttpPatch]
        public async Task<ActionResult> UpdateCharacterPlayer(
            [FromBody] UpdateCharacterPlayerRequestContract contract)
        {
            try
            {
                await _characterPlayerService.UpdateCharacterPlayer(contract);
                return NoContent();
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
        }

    }
}

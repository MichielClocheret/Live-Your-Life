using LiveYourLife.Domain.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace LiveYourLife.Api.Controllers
{
    [ApiController]
    [Route("api/dice")]
    public class DiceController(IDiceService dice, IGameService gameService) : ControllerBase
    {
        [HttpGet("roll")]
        public ActionResult<int> Roll()
        {
            return Ok(dice.Rol());
        }

        [HttpGet("roll/{max}")]
        public ActionResult<int> RollWithMax(int max)
        {
            try
            {
                return Ok(dice.RolTotGeldigeWorp(max));
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("assignjob/{playerId:guid}/{worp:int}")]
        public async Task<ActionResult> AssignJob(Guid playerId, int worp)
        {
            try
            {
                await gameService.AssignJobToPersona(playerId, worp);
                return Ok();
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(ex.Message);
            }
        }
    }
}

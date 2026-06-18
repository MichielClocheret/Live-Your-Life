using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace LiveYourLife.Api.Controllers;

[Route("api/[controller]")]
[ApiController]
public class CalculationsheetController(ICalculationsheetService service) : ControllerBase
{
    [HttpPost]
    public async Task<ActionResult<CalculationsheetReponseContract>> Create(
        [FromBody] CalculationsheetRequestContract request)
    {
        var result = await service.Create(request);
        return Ok(result);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CalculationsheetReponseContract>> Get(Guid id)
    {
        var result = await service.GetCalculationsheet(id);
        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpGet("by-player/{playerId}")]
    public async Task<ActionResult<CalculationsheetReponseContract>> GetByPlayer(Guid playerId)
    {
        var result = await service.GetByPlayerId(playerId);
        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] UpdateCalculationsheetRequestContract request)
    {
        request.Id = id;
        await service.Update(request);
        return NoContent();
    }
}

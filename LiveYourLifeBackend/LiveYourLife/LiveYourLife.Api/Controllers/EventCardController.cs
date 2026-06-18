using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Application.EventCards;
using LiveYourLife.Persistence.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace LiveYourLife.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EventCardController(
        IEventCardService _eventCardService,
        IPlayerRepository _playerRepository,
        ICalculationsheetRepository _calculationsheetRepository
    ) : ControllerBase
    {
        [HttpPost("play-turn")]
        public async Task<ActionResult<DrawEventCardResponseContract>> PlayTurn(
            [FromBody] DrawEventCardRequestContract request
        )
        {
            var player = await _playerRepository.GetByIdAsync(request.PlayerId);
            if (player == null)
                return NotFound("Player not found.");

            var sheet = await _calculationsheetRepository.GetCalculationsheet(request.SheetId);
            if (sheet == null)
                return NotFound("Calculationsheet not found.");

            var results = new List<EventCardTurnResult>();
            for (int i = 0; i < 3; i++)
            {
                var turn = await _eventCardService.PlayTurnAsync(
                    player,
                    sheet,
                    request.Phase,
                    request.HolidayDestination
                );

                if (i == 0)
                {
                    player.EventCard1Name = turn.CardTitle;
                    player.EventCard1Impact = turn.Outcome.BalanceChange;
                }
                else if (i == 1)
                {
                    player.EventCard2Name = turn.CardTitle;
                    player.EventCard2Impact = turn.Outcome.BalanceChange;
                }
                else
                {
                    player.EventCard3Name = turn.CardTitle;
                    player.EventCard3Impact = turn.Outcome.BalanceChange;
                }

                results.Add(new EventCardTurnResult
                {
                    PlayerId = player.Id,
                    PlayerName = player.Name,
                    CardTitle = turn.CardTitle,
                    CardDescription = turn.CardDescription,
                    Rolls = turn.Rolls,
                    BestRoll = turn.BestRoll,
                    OutcomeDescription = turn.Outcome.Description,
                    BalanceChange = turn.Outcome.BalanceChange,
                    IsFranchise = turn.Outcome.IsFranchise,
                });
            }

            await _calculationsheetRepository.Update(sheet);
            await _playerRepository.UpdatePlayerAsync(player);

            return Ok(new DrawEventCardResponseContract { EventCards = results });
        }
    }
}

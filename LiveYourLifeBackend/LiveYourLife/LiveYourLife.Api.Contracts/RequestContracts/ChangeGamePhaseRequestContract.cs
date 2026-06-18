using LiveYourLife.Domain.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Api.Contracts.RequestContracts;

public class ChangeGamePhaseRequestContract
{
    public Guid UserId { get; set; }
    public GamePhase NewPhase { get; set; }
}

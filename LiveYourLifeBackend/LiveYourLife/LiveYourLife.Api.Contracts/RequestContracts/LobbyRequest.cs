using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Model;

namespace LiveYourLife.Api.Contracts.RequestContracts
{
    public class LobbyRequest
    {
        public Guid HostId { get; set; }

        public GamePhase CurrentPhase { get; set; } = GamePhase.Lobby;
        public int AgeGroup { get; set; }
        public string SchoolName { get; set; }
        public string SchoolCountry { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime? EndTime { get; set; }
    }

    public class JoinLobbyRequest
    {
        public String GameCode { get; set; }
    }
}

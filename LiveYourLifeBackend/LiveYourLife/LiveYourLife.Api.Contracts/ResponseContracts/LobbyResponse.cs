using LiveYourLife.Domain.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Api.Contracts.ResponseContracts
{
    public class LobbyResponse
    {
        public Guid Id { get; set; }
        public Guid HostId { get; set; }
        public GamePhase currentPhase { get; set; }
        public int AgeGroup { get; set; }
        public string SchoolName { get; set; }
        public string SchoolCountry { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime? EndTime { get; set; }
        public bool? ClosedEarly { get; set; }

        public string Code { get; set; }

        public List<TeamResponseContract> Teams { get; set; } = new List<TeamResponseContract>();
    }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Domain.Model
{
    public class LobbyModel
    {
        public Guid Id { get; set; }
        public Guid HostId { get; set; }

        public GamePhase CurrentPhase { get; set; }
        public int AgeGroup { get; set; }
        public string SchoolName { get; set; }
        public string SchoolCountry { get; set; }
        public DateTime StartTime { get; set; } = DateTime.UtcNow;
        public DateTime? EndTime { get; set; }
        public bool? ClosedEarly { get; set; }
        public List<TeamModel> Teams { get; set; } = new List<TeamModel>();

        public string GameCode { get; set; }
    }
}

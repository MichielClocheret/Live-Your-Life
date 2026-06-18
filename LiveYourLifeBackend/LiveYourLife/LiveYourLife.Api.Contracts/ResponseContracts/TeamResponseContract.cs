using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Api.Contracts.ResponseContracts
{
    public class TeamResponseContract
    {
        public Guid Id { get; set; }

        public string Name { get; set; }

        public Guid LobbyId { get; set; }

        public List<PlayerResponseContract> Players { get; set; }

        public bool? Completed { get; set; }
    }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Api.Contracts.RequestContracts
{
    public class TeamRequestContract
    {
        public string? Name { get; set; }

        public List<PlayerRequestContract>? Players { get; set; }
    }
}

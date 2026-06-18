using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Api.Contracts.RequestContracts
{
    public class PlayerRequestContract
    {
        public string Name { get; set; }
        public int? InvestorsProfile { get; set; }
        public Guid TeamId { get; set; }
    }
}

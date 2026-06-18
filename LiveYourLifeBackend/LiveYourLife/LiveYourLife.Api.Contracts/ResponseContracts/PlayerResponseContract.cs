using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Api.Contracts.ResponseContracts
{
    public class PlayerResponseContract
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public int? InvestorsProfile { get; set; }
        public Guid TeamId { get; set; }
        public string? EventCard1Name { get; set; }
        public decimal? EventCard1Impact { get; set; }
        public string? EventCard2Name { get; set; }
        public decimal? EventCard2Impact { get; set; }
        public string? EventCard3Name { get; set; }
        public decimal? EventCard3Impact { get; set; }

        public CharacterPlayerResponseContract? characterPlayer { get; set; }
    }
}

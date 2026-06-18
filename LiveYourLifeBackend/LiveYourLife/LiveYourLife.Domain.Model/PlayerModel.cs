using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Domain.Model
{
    public class PlayerModel
    {
        public Guid Id { get; set; }
        public string Name { get; set; }

        public Guid TeamId { get; set; }

        public int? InvestorsProfile { get; set; }

        public string? EventCard1Name { get; set; }

        public decimal? EventCard1Impact { get; set; }

        public string? EventCard2Name { get; set; }

        public decimal? EventCard2Impact { get; set; }

        public string? EventCard3Name { get; set; }

        public decimal? EventCard3Impact { get; set; }
        
        public CharachterPlayerModel? CharachterPlayer { get; set; }

    }
}

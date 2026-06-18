using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Domain.Model
{
    public class TeamModel
    {
        public Guid Id { get; set; }

        public string Name { get; set; } // als de teams zichzelf een naam willen geven

        public Guid LobbyId { get; set; }

        public List<PlayerModel> Players { get; set; } = new List<PlayerModel>();
    }
}

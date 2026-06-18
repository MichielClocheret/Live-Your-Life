using System;
using System.Collections.Generic;

namespace LiveYourLife.Persistence.Entities;

public class Team
{
    public Guid Id { get; set; }

    public Guid LobbyId { get; set; }

    public string? Name { get; set; }

    public Lobby Lobby { get; set; } = null!;

    public ICollection<Player> Players { get; set; } = new List<Player>();
}

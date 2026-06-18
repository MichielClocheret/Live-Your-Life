using System;
using System.Collections.Generic;

namespace LiveYourLife.Persistence.Entities;

public class Lobby
{
    public Guid Id { get; set; }

    public Guid HostId { get; set; }

    public string Gamephase { get; set; } = null!;

    public int AgeGroup { get; set; }

    public string SchoolName { get; set; } = null!;

    public string SchoolCountry { get; set; } = null!;

    public DateTime StartTime { get; set; }

    public DateTime? EndTime { get; set; }

    public sbyte? ClosedEarly { get; set; }

    public string? GameCode { get; set; }

    public ICollection<Team> Teams { get; set; } = new List<Team>();
}

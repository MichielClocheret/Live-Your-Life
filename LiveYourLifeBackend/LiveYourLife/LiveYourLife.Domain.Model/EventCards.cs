namespace LiveYourLife.Domain.Model;

public class SecondCarCard : EventCard
{
    public override string Title => "Second Car";
    public override string Description => "-€15.000 (n/a voor singles)";

    public override EventOutcome Resolve(PlayerState player, int diceRoll)
    {
        if (!player.IsMarried)
            return new EventOutcome
            {
                Description = "Tweede auto – niet van toepassing voor singles",
                BalanceChange = 0,
            };

        return new EventOutcome { Description = "Tweede auto aankopen", BalanceChange = -15_000 };
    }
}

public class DivorceCard : EventCard
{
    public override string Title => "Divorce";
    public override string Description => "Verlies van salaris partner (n/a voor singles)";

    public override EventOutcome Resolve(PlayerState player, int diceRoll)
    {
        if (!player.IsMarried)
            return new EventOutcome
            {
                Description = "Divorce – niet van toepassing voor singles",
                BalanceChange = 0,
            };

        return new EventOutcome
        {
            Description = $"Divorce – verlies steun ouders partner (–€{player.PartnerSupportParents:N0})",
            BalanceChange = -player.PartnerSupportParents,
        };
    }
}

public class InheritanceCard : EventCard
{
    private static readonly decimal[] _outcomes = { 10_000, 25_000, 40_000 };

    public override string Title => "Inheritance";
    public override string Description =>
        "Gooi de dobbelsteen. Elke 'Tijd met de familie'-cirkel = 1 extra worp. Beste worp telt.";

    public override int BonusRolls(PlayerState player) => player.TimeWithFamilyCircles;

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        new()
        {
            Description = $"Erfenis (worp {diceRoll})",
            BalanceChange = _outcomes[Tier(diceRoll)],
        };
}

public class HouseOnFireCard : EventCard
{
    public override string Title => "House on Fire";
    public override string Description => "Heb je een brandverzekering?";

    public override EventOutcome Resolve(PlayerState player, int diceRoll)
    {
        bool hasFire = player.HomeInsurance is HomeInsurance.Fire or HomeInsurance.Family;

        return hasFire
            ? new EventOutcome
            {
                Description = "Huis in brand – brandverzekering",
                IsFranchise = true,
                BalanceChange = -450,
            }
            : new EventOutcome
            {
                Description = "Huis in brand – geen verzekering",
                BalanceChange = -250_000,
            };
    }
}

public class CarAccidentParkedCard : EventCard
{
    public override string Title => "Car Accident (Parked Car)";
    public override string Description =>
        "Je rijdt in op een geparkeerde auto. Beide wagens beschadigd.";

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        player.CarInsurance switch
        {
            CarInsurance.CLFull => new EventOutcome
            {
                Description = "BA + Omnium – franchise",
                IsFranchise = true,
                BalanceChange = -1_000,
            },
            CarInsurance.CLComprehensive => new EventOutcome
            {
                Description = "BA + Mini-omnium",
                BalanceChange = -5_000,
            },
            _ => new EventOutcome { Description = "Enkel BA", BalanceChange = -5_000 },
        };
}

public class CarAccidentHailCard : EventCard
{
    public override string Title => "Car Accident (Hailstorm)";
    public override string Description => "Zware hagelbui veroorzaakt veel schade aan je auto.";

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        player.CarInsurance switch
        {
            CarInsurance.CLFull => new EventOutcome
            {
                Description = "BA + Omnium – franchise",
                IsFranchise = true,
                BalanceChange = -1_000,
            },
            CarInsurance.CLComprehensive => new EventOutcome
            {
                Description = "BA + Mini-omnium – franchise",
                IsFranchise = true,
                BalanceChange = -500,
            },
            _ => new EventOutcome { Description = "Enkel BA", BalanceChange = -3_500 },
        };
}

// ─────────────────────────────────────────────────────────────

/// <summary>
/// Je rijdt in op een andere wagen in een file.
/// Naast voertuigschade ook een letselschade.
/// </summary>
public class CarAccidentTrafficCard : EventCard
{
    public override string Title => "Car Accident (Traffic Jam)";
    public override string Description =>
        "Je rijdt in op een andere wagen in een file. Voertuig- én letselschade.";

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        player.CarInsurance switch
        {
            CarInsurance.CLFull => new EventOutcome
            {
                Description = "BA + Omnium – franchise",
                IsFranchise = true,
                BalanceChange = -1_000,
            },
            CarInsurance.CLComprehensive => new EventOutcome
            {
                Description = "BA + Mini-omnium",
                BalanceChange = -3_500,
            },
            CarInsurance.CL => new EventOutcome
            {
                Description = "Enkel BA",
                BalanceChange = -7_500,
            },
            _ => new EventOutcome { Description = "Geen verzekering", BalanceChange = -7_500 },
        };
}

public class StormDamagePoolCard : EventCard
{
    public override string Title => "Storm Damage (Pool House)";
    public override string Description =>
        "Trampoline beschadigt poolhuis buur. Heb je een familiale verzekering?";

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        player.HomeInsurance == HomeInsurance.Family
            ? new EventOutcome
            {
                Description = "Familiale verzekering – franchise",
                IsFranchise = true,
                BalanceChange = -250,
            }
            : new EventOutcome
            {
                Description = "Geen familiale verzekering",
                BalanceChange = -5_000,
            };
}

public class StormDamageRoofCard : EventCard
{
    public override string Title => "Storm Damage (Roof Tiles)";
    public override string Description =>
        "Dakpannen vliegen door raam buur. Heb je een brandverzekering?";

    public override EventOutcome Resolve(PlayerState player, int diceRoll)
    {
        bool hasFire = player.HomeInsurance is HomeInsurance.Fire or HomeInsurance.Family;

        return hasFire
            ? new EventOutcome { Description = "Brandverzekering – franchise", IsFranchise = true, BalanceChange = -450 }
            : new EventOutcome { Description = "Geen brandverzekering", BalanceChange = -5_000 };
    }
}

public class DismissalCard : EventCard
{
    private static readonly decimal[] _penalties = { -10_000, -7_500, -5_000, -2_500 };

    public override string Title => "Dismissal / Job Loss";
    public override string Description =>
        "Verlies bepaald door 'Opleiding'-cirkels op karakterblad.";

    public override EventOutcome Resolve(PlayerState player, int diceRoll)
    {
        int circles = Math.Clamp(player.EducationCircles, 0, 3);
        return new EventOutcome
        {
            Description = $"Ontslag ({circles} opleiding-cirkels)",
            BalanceChange = _penalties[circles],
        };
    }
}

public class PromotionCard : EventCard
{
    private static readonly decimal[] _bonuses = { 0, 5_000, 7_500, 10_000 };

    public override string Title => "Promotion";
    public override string Description =>
        "Promotie bepaald door 'Opleiding'-cirkels op karakterblad.";

    public override EventOutcome Resolve(PlayerState player, int diceRoll)
    {
        int circles = Math.Clamp(player.EducationCircles, 0, 3);
        return new EventOutcome
        {
            Description =
                circles == 0
                    ? "Promotie – geen effect (0 opleiding-cirkels)"
                    : $"Promotie ({circles} opleiding-cirkels)",
            BalanceChange = _bonuses[circles],
        };
    }
}

public class NewJobCard : EventCard
{
    private static readonly decimal[] _bonuses = { 3_000, 7_000, 15_000 };

    public override string Title => "New (Different) Job";
    public override string Description =>
        "Gooi de dobbelsteen. Elke 'Opleiding'-cirkel = 1 extra worp. Beste worp telt.";

    public override int BonusRolls(PlayerState player) => player.EducationCircles;

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        new()
        {
            Description = $"Nieuwe job (worp {diceRoll})",
            BalanceChange = _bonuses[Tier(diceRoll)],
        };
}

public class IllnessSalaryCard : EventCard
{
    public override string Title => "Illness (Salary)";
    public override string Description =>
        "Ziek, tijdelijk niet werken. Werknemer behoudt salaris; zelfstandige -€7.500.";

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        player.Employment == EmploymentType.Employee
            ? new EventOutcome
            {
                Description = "Ziekte – werknemer, salaris behouden",
                BalanceChange = 0,
            }
            : new EventOutcome { Description = "Ziekte – zelfstandige", BalanceChange = -7_500 };
}

public class IllnessDiceCard : EventCard
{
    private static readonly decimal[] _penalties = { -5_000, -10_000, -20_000 };

    public override string Title => "Illness (Dice)";
    public override string Description =>
        "Gooi de dobbelsteen. Elke 'Gezond leven'-cirkel = 1 extra worp. Beste worp telt.";

    public override int BonusRolls(PlayerState player) => player.HealthyLivingCircles;

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        new()
        {
            Description = $"Ziekte (worp {diceRoll})",
            BalanceChange = _penalties[Tier(diceRoll)],
        };
}

public class HospitalTreatmentCard : EventCard
{
    public override string Title => "Hospital Treatment";
    public override string Description => "Heb je een hospitalisatieverzekering?";

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        player.HospInsurance == HospitalisationInsurance.Has
            ? new EventOutcome
            {
                Description = "Hospitalisatieverzekering – franchise",
                IsFranchise = true,
                BalanceChange = -75,
            }
            : new EventOutcome
            {
                Description = "Geen hospitalisatieverzekering",
                BalanceChange = -2_000,
            };
}

public class FinancialSupportCard : EventCard
{
    private static readonly decimal[] _bonuses = { 10_000, 25_000, 50_000 };

    public override string Title => "Financial Support";
    public override string Description =>
        "Gooi de dobbelsteen. Elke 'Tijd met de familie'-cirkel = 1 extra worp. Beste worp telt.";

    public override int BonusRolls(PlayerState player) => player.TimeWithFamilyCircles;

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        new()
        {
            Description = $"Financiële steun (worp {diceRoll})",
            BalanceChange = _bonuses[Tier(diceRoll)],
        };
}

public class OnHolidayCard : EventCard
{
    public override string Title => "On Holiday";
    public override string Description =>
        "Tijd voor vakantie! Kies bestemming. Kosten per gezinslid.";
    public HolidayDestination Destination { get; set; } = HolidayDestination.OwnCountry;

    public override EventOutcome Resolve(PlayerState player, int diceRoll)
    {
        decimal costPerPerson = Destination switch
        {
            HolidayDestination.OwnCountry => 500,
            HolidayDestination.NeighbouringCountry => 1_500,
            HolidayDestination.FurtherAfield => 5_000,
            _ => 500,
        };

        decimal total = -costPerPerson * player.FamilyMembers;

        return new EventOutcome
        {
            Description =
                $"Vakantie – {Destination} ({player.FamilyMembers} gezinsleden × €{costPerPerson:N0})",
            BalanceChange = total,
        };
    }
}

public enum HolidayDestination
{
    OwnCountry,
    NeighbouringCountry,
    FurtherAfield,
}

public class LeakingRoofCard : EventCard
{
    public override string Title => "Leaking Roof";
    public override string Description =>
        "Dak moet vervangen worden. Geen verzekeringsclaim. Eigenaar: -€10.000.";

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        player.OwnsHome
            ? new EventOutcome { Description = "Lekkend dak – eigenaar", BalanceChange = -10_000 }
            : new EventOutcome
            {
                Description = "Lekkend dak – huurder (eigenaar betaalt)",
                BalanceChange = 0,
            };
}

public class HousingCostsHighCard : EventCard
{
    private static readonly decimal[] _penalties = { -5_000, -15_000, -25_000 };

    public override string Title => "Housing Costs (High)";
    public override string Description =>
        "Gooi de dobbelsteen. 'Sociaal leven' + 'Vrijwilligerswerk'-cirkels = extra worpen. Beste telt.";

    public override int BonusRolls(PlayerState player) =>
        player.SocialLifeCircles + player.VolunteerWorkCircles;

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        new()
        {
            Description = $"Woonkosten – hoog (worp {diceRoll})",
            BalanceChange = _penalties[Tier(diceRoll)],
        };
}

public class HousingCostsLowCard : EventCard
{
    private static readonly decimal[] _penalties = { -3_000, -8_000, -15_000 };

    public override string Title => "Housing Costs (Low)";
    public override string Description =>
        "Gooi de dobbelsteen. 'Sociaal leven' + 'Vrijwilligerswerk'-cirkels = extra worpen. Beste telt.";

    public override int BonusRolls(PlayerState player) =>
        player.SocialLifeCircles + player.VolunteerWorkCircles;

    public override EventOutcome Resolve(PlayerState player, int diceRoll) =>
        new()
        {
            Description = $"Woonkosten – laag (worp {diceRoll})",
            BalanceChange = _penalties[Tier(diceRoll)],
        };
}

public class DepressionCard : EventCard
{
    private static readonly decimal?[] _outcomes = { null, -2_500m, -5_000m };

    public override string Title => "Depression / Burnout / Boreout";
    public override string Description =>
        "Gooi de dobbelsteen. 'Gezond leven' + 'Sociaal leven'-cirkels = extra worpen. Beste telt.";

    public override int BonusRolls(PlayerState player) =>
        player.HealthyLivingCircles + player.SocialLifeCircles;

    public override EventOutcome Resolve(PlayerState player, int diceRoll)
    {
        decimal? amount = _outcomes[Tier(diceRoll)];
        return amount.HasValue
            ? new EventOutcome
            {
                Description = $"Depressie/burnout (worp {diceRoll})",
                BalanceChange = amount.Value,
            }
            : new EventOutcome
            {
                Description = $"Depressie/burnout (worp {diceRoll}) – geen financieel impact",
                BalanceChange = 0,
            };
    }
}

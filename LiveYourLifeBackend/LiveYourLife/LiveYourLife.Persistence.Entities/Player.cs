using System;
using System.Collections.Generic;

namespace LiveYourLife.Persistence.Entities;

public class Player
{
    public Guid Id { get; set; }

    public string Name { get; set; } = null!;

    public string? PersonaName { get; set; }

    public Guid? TeamId { get; set; }

    public int? InvestorProfile { get; set; }

    public string? Degree { get; set; }

    public string? Interest1 { get; set; }

    public string? Interest2 { get; set; }

    public string? FamilyInfo { get; set; }

    public string? DreamInfo { get; set; }

    public double? Phase1Factor { get; set; }

    public double? Phase2Factor { get; set; }

    public int? WorkExperience { get; set; }

    public string? Job { get; set; }

    public decimal? F1GrossMonthly { get; set; }

    public decimal? F1NetMonthly { get; set; }

    public decimal? F2GrossMonthly { get; set; }

    public decimal? F2NetMonthly { get; set; }

    public decimal? NetPension { get; set; }

    public string? EmployeeBenefits { get; set; }

    public string? SupportParents { get; set; }

    public int? NumberChildren { get; set; }

    public decimal? SupportPartnerParents { get; set; }

    public int? SfVolunteerwork { get; set; }

    public int? SfSocialLife { get; set; }

    public int? SfFamilyTime { get; set; }

    public int? SfEducationTraining { get; set; }

    public int? SfStudentjobSpend { get; set; }

    public int? SfStudentjobSave { get; set; }

    public int? SfHealthyLiving { get; set; }

    public string? EventCard1Name { get; set; }

    public decimal? EventCard1Impact { get; set; }

    public string? EventCard2Name { get; set; }

    public decimal? EventCard2Impact { get; set; }

    public string? EventCard3Name { get; set; }

    public decimal? EventCard3Impact { get; set; }

    public ICollection<Calculationsheet> Calculationsheets { get; set; } = new List<Calculationsheet>();

    public Team? Team { get; set; }
}

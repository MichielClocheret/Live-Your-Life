using System;
using System.Collections.Generic;

namespace LiveYourLife.Persistence.Entities;

public partial class Persona
{
    public Guid Id { get; set; }

    public string Naam { get; set; } = null!;

    public string Studie { get; set; } = null!;

    public string Interesse1 { get; set; } = null!;

    public string? Interesse2 { get; set; }

    public string InfoFamilie { get; set; } = null!;

    public string InfoDroom { get; set; } = null!;

    public decimal Fase1Factor { get; set; }

    public decimal Fase2Factor { get; set; }

    public int Workexperience { get; set; }

    public string EmployeeBenefits { get; set; } = null!;

    public string SupportParents { get; set; } = null!;
    public int? SfVolunteerwork { get; set; }

    public int? SfSocialLife { get; set; }

    public int? SfFamilyTime { get; set; }

    public int? SfEducationTraining { get; set; }

    public int? SfStudentjobSpend { get; set; }

    public int? SfStudentjobSave { get; set; }

    public int? SfHealthyLiving { get; set; }

}

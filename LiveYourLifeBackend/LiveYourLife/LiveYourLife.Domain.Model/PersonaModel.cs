using System;

namespace LiveYourLife.Domain.Model;

public class PersonaModel
{
    // Person Info
    public int Id { get; set; }
    public double Fase1Factor { get; set; }
    public double Fase2Factor { get; set; }
    public string Name { get; set; }
    public int Age { get; set; }
    public string Study { get; set; }
    public string Interesse_1 { get; set; }
    public string Interesse_2 { get; set; }
    public string Info_1 { get; set; }
    public string Info_2 { get; set; }
    public string Info_3 { get; set; }
    public int WorkExperienceInYears { get; set; }

    // Detail Info
    public string EmployeeBenefits_1 { get; set; }
    public string EmployeeBenefits_2 { get; set; }
    public string Fase1_SupportFromParents { get; set; } // Zowel tekst als bedragen, dus string
    public int Fase2_Kids { get; set; }
    public string Fase2_SupportFromParents { get; set; }

    //StudentPhase
    public int? SfVolunteerwork { get; set; }
    public int? SfSocialLife { get; set; }
    public int? SfFamilyTime { get; set; }
    public int? SfEducationTraining { get; set; }
    public int? SfStudentjobSpend { get; set; }
    public int? SfStudentjobSave { get; set; }
    public int? SfHealthyLiving { get; set; }

    // Jobs
    public List<JobModel> PossibleJobs { get; set; } = new();
    public JobModel? ChosenJob { get; set; }
}

public class JobModel
{
    public string JobName { get; set; }
    public string DiceRange { get; set; } = string.Empty;

    public decimal Fase1_BrutoMaandloon { get; set; }
    public decimal Fase1_NettoMaandloon { get; set; }
    public decimal Fase2_BrutoMaandloon { get; set; }
    public decimal Fase2_NettoMaandloon { get; set; }
    public decimal NettoPensioen { get; set; }
}

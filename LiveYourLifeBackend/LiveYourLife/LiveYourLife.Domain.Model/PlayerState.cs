using LiveYourLife.Domain.Model;

public class PlayerState
{
    public Guid Id { get; set; }
    public string Name { get; set; } = "";
    public decimal Balance { get; set; }

    // Familie
    public bool IsMarried { get; set; }
    public int FamilyMembers { get; set; } = 1;
    public decimal PartnerSupportParents { get; set; }
    public bool OwnsHome { get; set; }

    // Verzekeringen
    public CarInsurance CarInsurance { get; set; }
    public HomeInsurance HomeInsurance { get; set; }
    public HospitalisationInsurance HospInsurance { get; set; }

    // Tewerkstelling
    public EmploymentType Employment { get; set; }

    // Character sheet circles (Sf-velden van Player)
    public int TimeWithFamilyCircles { get; set; }   // SfFamilyTime
    public int EducationCircles { get; set; }         // SfEducationTraining
    public int HealthyLivingCircles { get; set; }     // SfHealthyLiving
    public int SocialLifeCircles { get; set; }        // SfSocialLife
    public int VolunteerWorkCircles { get; set; }     // SfVolunteerwork
}
using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Entities;

public static class PlayerMapper
{
    public static PlayerState ToPlayerState(
        this Player player,
        Calculationsheet sheet,
        int phase)
    {
        bool isMarried    = phase switch
        {
            2 => (sheet.F2PartnerMonthlySalary ?? 0) > 0,
            3 => (player.SupportPartnerParents  ?? 0) > 0,
            _ => false,
        };
        int  familyMembers = 1
            + (isMarried ? 1 : 0)
            + (player.NumberChildren ?? 0);

        decimal balance = phase == 1
            ? sheet.F1Total          ?? 0
            : sheet.F2CurrentAccount ?? 0;

        return new PlayerState
        {
            Id            = player.Id,
            Name          = player.Name,
            Balance       = balance,
            IsMarried             = isMarried,
            FamilyMembers         = familyMembers,
            PartnerSupportParents = isMarried ? (player.SupportPartnerParents ?? 0) : 0,
            OwnsHome      = DetectOwnsHome(sheet, phase),
            CarInsurance  = DetectCarInsurance(sheet, phase),
            HomeInsurance = DetectHomeInsurance(sheet, phase),
            HospInsurance = DetectHospInsurance(sheet, phase),
            Employment    = DetectEmployment(player),

            // Sf-velden rechtstreeks van Player entity
            TimeWithFamilyCircles = player.SfFamilyTime        ?? 0,
            EducationCircles      = player.SfEducationTraining  ?? 0,
            HealthyLivingCircles  = player.SfHealthyLiving      ?? 0,
            SocialLifeCircles     = player.SfSocialLife         ?? 0,
            VolunteerWorkCircles  = player.SfVolunteerwork      ?? 0,
        };
    }

    private static bool DetectOwnsHome(Calculationsheet sheet, int phase) =>
        phase == 1
            ? (sheet.F1TsPurchaseamount ?? 0) > 0
            : (sheet.F2TsPurchaseamount ?? 0) > 0;

    private static CarInsurance DetectCarInsurance(Calculationsheet sheet, int phase)
    {
        decimal monthly = phase == 1
            ? sheet.F1TsCarInsurance  ?? 0
            : sheet.F2TsCarinsurance  ?? 0;
        return monthly switch
        {
            <= 0   => CarInsurance.None,
            < 50   => CarInsurance.CL,
            < 100  => CarInsurance.CLComprehensive,
            _      => CarInsurance.CLFull
        };
    }

    private static HomeInsurance DetectHomeInsurance(Calculationsheet sheet, int phase)
    {
        decimal fire   = phase == 1 ? sheet.F1InsFire   ?? 0 : sheet.F2InsFire   ?? 0;
        decimal family = phase == 1 ? sheet.F1InsFamily ?? 0 : sheet.F2InsFamily ?? 0;

        // Family omvat altijd brand
        if (family > 0) return HomeInsurance.Family;
        if (fire   > 0) return HomeInsurance.Fire;
        return HomeInsurance.None;
    }

    private static HospitalisationInsurance DetectHospInsurance(Calculationsheet sheet, int phase)
    {
        decimal hosp = phase == 1
            ? sheet.F1InsHospitalisation ?? 0
            : sheet.F2InsHospitalisation ?? 0;

        return hosp > 0
            ? HospitalisationInsurance.Has
            : HospitalisationInsurance.None;
    }

    private static EmploymentType DetectEmployment(Player player)
    {
        if (player.Job is null) return EmploymentType.Employee;

        return player.Job.Contains("zelfstandige", StringComparison.OrdinalIgnoreCase)
            || player.Job.Contains("self-employed",  StringComparison.OrdinalIgnoreCase)
            ? EmploymentType.SelfEmployed
            : EmploymentType.Employee;
    }
}
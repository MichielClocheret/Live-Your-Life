using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Entities;

namespace LiveYourLife.Domain.Services.Mapping;

public static class CharacterPlayerMappingExtensions
{
    public static CharacterPlayerResponseContract AsContract(this Player player)
    {
        return new CharacterPlayerResponseContract
        {
            Id = player.Id,
            PlayerId = player.Id,
            Name = player.PersonaName ?? string.Empty,
            Degree = player.Degree ?? string.Empty,
            Interest1 = player.Interest1 ?? string.Empty,
            Interest2 = player.Interest2 ?? string.Empty,
            FamilyInfo = player.FamilyInfo ?? string.Empty,
            DreamInfo = player.DreamInfo ?? string.Empty,
            Phase1Factor = player.Phase1Factor ?? 0,
            Phase2Factor = player.Phase2Factor ?? 0,
            WorkExperience = player.WorkExperience ?? 0,
            Job = player.Job,
            F1GrossMonthly = player.F1GrossMonthly,
            F1NetMonthly = player.F1NetMonthly,
            F2GrossMonthly = player.F2GrossMonthly,
            F2NetMonthly = player.F2NetMonthly,
            NetPension = player.NetPension,
            EmployeeBenefits = player.EmployeeBenefits,
            SupportParents = player.SupportParents,
            NumberChildren = player.NumberChildren,
            SfVolunteerwork = player.SfVolunteerwork,
            SfSocialLife = player.SfSocialLife,
            SfFamilyTime = player.SfFamilyTime,
            SfEducationTraining = player.SfEducationTraining,
            SfStudentjobSpend = player.SfStudentjobSpend,
            SfStudentjobSave = player.SfStudentjobSave,
            SfHealthyLiving = player.SfHealthyLiving,
            SupportPartnerParents = player.SupportPartnerParents,
            EventCard1Name = player.EventCard1Name,
            EventCard1Impact = player.EventCard1Impact,
            EventCard2Name = player.EventCard2Name,
            EventCard2Impact = player.EventCard2Impact,
            EventCard3Name = player.EventCard3Name,
            EventCard3Impact = player.EventCard3Impact,
            CalculationSheet = player.Calculationsheets.FirstOrDefault()?.AsContract()
        };
    }

    public static CharacterPlayerResponseContract AsContract(this CharachterPlayerModel model)
    {
        return new CharacterPlayerResponseContract
        {
            Id = model.Id,
            PlayerId = model.PlayerId,
            Name = model.Name,
            Degree = model.Degree,
            Interest1 = model.Interest1,
            Interest2 = model.Interest2,
            FamilyInfo = model.FamilyInfo,
            DreamInfo = model.DreamInfo,
            Phase1Factor = model.Phase1Factor,
            Phase2Factor = model.Phase2Factor,
            WorkExperience = model.WorkExperience,
            Job = model.Job,
            F1GrossMonthly = model.F1GrossMonthly,
            F1NetMonthly = model.F1NetMonthly,
            F2GrossMonthly = model.F2GrossMonthly,
            F2NetMonthly = model.F2NetMonthly,
            NetPension = model.NetPension,
            EmployeeBenefits = model.EmployeeBenefits,
            SupportParents = model.SupportParents,
            NumberChildren = model.NumberChildren,
            SfVolunteerwork = model.SfVolunteerwork,
            SfSocialLife = model.SfSocialLife,
            SfFamilyTime = model.SfFamilyTime,
            SfEducationTraining = model.SfEducationTraining,
            SfStudentjobSpend = model.SfStudentjobSpend,
            SfStudentjobSave = model.SfStudentjobSave,
            SfHealthyLiving = model.SfHealthyLiving,
            SupportPartnerParents = model.SupportPartnerParents,
            EventCard1Name = model.EventCard1Name,
            EventCard1Impact = model.EventCard1Impact,
            EventCard2Name = model.EventCard2Name,
            EventCard2Impact = model.EventCard2Impact,
            EventCard3Name = model.EventCard3Name,
            EventCard3Impact = model.EventCard3Impact
        };
    }

    public static CharachterPlayerModel AsModel(this Player entity)
    {
        return new CharachterPlayerModel
        {
            Id = entity.Id,
            PlayerId = entity.Id,
            Name = entity.PersonaName ?? string.Empty,
            Degree = entity.Degree ?? string.Empty,
            Interest1 = entity.Interest1 ?? string.Empty,
            Interest2 = entity.Interest2 ?? string.Empty,
            FamilyInfo = entity.FamilyInfo ?? string.Empty,
            DreamInfo = entity.DreamInfo ?? string.Empty,
            Phase1Factor = entity.Phase1Factor ?? 0,
            Phase2Factor = entity.Phase2Factor ?? 0,
            WorkExperience = entity.WorkExperience ?? 0,
            Job = entity.Job,
            F1GrossMonthly = entity.F1GrossMonthly,
            F1NetMonthly = entity.F1NetMonthly,
            F2GrossMonthly = entity.F2GrossMonthly,
            F2NetMonthly = entity.F2NetMonthly,
            NetPension = entity.NetPension,
            EmployeeBenefits = entity.EmployeeBenefits,
            SupportParents = entity.SupportParents,
            NumberChildren = entity.NumberChildren,
            SfVolunteerwork = entity.SfVolunteerwork,
            SfSocialLife = entity.SfSocialLife,
            SfFamilyTime = entity.SfFamilyTime,
            SfEducationTraining = entity.SfEducationTraining,
            SfStudentjobSpend = entity.SfStudentjobSpend,
            SfStudentjobSave = entity.SfStudentjobSave,
            SfHealthyLiving = entity.SfHealthyLiving,
            SupportPartnerParents = entity.SupportPartnerParents,
            EventCard1Name = entity.EventCard1Name,
            EventCard1Impact = entity.EventCard1Impact,
            EventCard2Name = entity.EventCard2Name,
            EventCard2Impact = entity.EventCard2Impact,
            EventCard3Name = entity.EventCard3Name,
            EventCard3Impact = entity.EventCard3Impact
        };
    }

    public static void ApplyCharacterPlayerUpdates(
        this Player player,
        UpdateCharacterPlayerRequestContract contract)
    {
        player.PersonaName = contract.Name;
        player.Degree = contract.Degree;
        player.Interest1 = contract.Interest1;
        player.Interest2 = contract.Interest2;
        player.FamilyInfo = contract.FamilyInfo;
        player.DreamInfo = contract.DreamInfo;
        player.Phase1Factor = contract.Phase1Factor;
        player.Phase2Factor = contract.Phase2Factor;
        player.WorkExperience = contract.WorkExperience;
        player.Job = contract.Job;
        player.F1GrossMonthly = contract.F1GrossMonthly;
        player.F1NetMonthly = contract.F1NetMonthly;
        player.F2GrossMonthly = contract.F2GrossMonthly;
        player.F2NetMonthly = contract.F2NetMonthly;
        player.NetPension = contract.NetPension;
        player.EmployeeBenefits = contract.EmployeeBenefits;
        player.SupportParents = contract.SupportParents;
        player.NumberChildren = contract.NumberChildren;
        player.SfVolunteerwork = contract.SfVolunteerwork;
        player.SfSocialLife = contract.SfSocialLife;
        player.SfFamilyTime = contract.SfFamilyTime;
        player.SfEducationTraining = contract.SfEducationTraining;
        player.SfStudentjobSpend = contract.SfStudentjobSpend;
        player.SfStudentjobSave = contract.SfStudentjobSave;
        player.SfHealthyLiving = contract.SfHealthyLiving;
        player.SupportPartnerParents = contract.SupportPartnerParents;
    }
}

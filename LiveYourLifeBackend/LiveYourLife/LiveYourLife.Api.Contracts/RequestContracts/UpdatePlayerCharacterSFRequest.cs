using System;

namespace LiveYourLife.Api.Contracts.RequestContracts;

public class UpdatePlayerCharacterSFRequest
{
    public Guid PlayerId { get; set; }
    public int? SfVolunteerwork { get; set; }

    public int? SfSocialLife { get; set; }

    public int? SfFamilyTime { get; set; }

    public int? SfEducationTraining { get; set; }

    public int? SfStudentjobSpend { get; set; }

    public int? SfStudentjobSave { get; set; }

    public int? SfHealthyLiving { get; set; }
}

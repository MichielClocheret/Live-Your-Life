using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Domain.Services.Mapping
{
    public static class PlayerMapping
    {
        public static PlayerModel AsModel(this PlayerRequestContract contract)
        {
            return new PlayerModel
            {
                Id = Guid.NewGuid(),
                Name = contract.Name,
                TeamId = contract.TeamId,
                InvestorsProfile = contract.InvestorsProfile,
            };
        }

        public static PlayerResponseContract AsContract(this PlayerModel model)
        {
            return new PlayerResponseContract
            {
                Id = model.Id,
                TeamId= model.TeamId,
                Name = model.Name,
                InvestorsProfile = model.InvestorsProfile,
                EventCard1Name = model.EventCard1Name,
                EventCard1Impact = model.EventCard1Impact,
                EventCard2Name = model.EventCard2Name,
                EventCard2Impact = model.EventCard2Impact,
                EventCard3Name = model.EventCard3Name,
                EventCard3Impact = model.EventCard3Impact,
                characterPlayer = model.CharachterPlayer?.AsContract(),
            };
        }

        public static Player AsEntity(this PlayerModel model)
        {
            return new Player
            {
                Id = model.Id,
                TeamId = model.TeamId,
                Name = model.Name,
                InvestorProfile = model.InvestorsProfile,
                EventCard1Name = model.EventCard1Name,
                EventCard1Impact = model.EventCard1Impact,
                EventCard2Name = model.EventCard2Name,
                EventCard2Impact = model.EventCard2Impact,
                EventCard3Name = model.EventCard3Name,
                EventCard3Impact = model.EventCard3Impact,
                Degree = model.CharachterPlayer?.Degree,
                Interest1 = model.CharachterPlayer?.Interest1,
                Interest2 = model.CharachterPlayer?.Interest2,
                FamilyInfo = model.CharachterPlayer?.FamilyInfo,
                DreamInfo = model.CharachterPlayer?.DreamInfo,
                Phase1Factor = model.CharachterPlayer?.Phase1Factor,
                Phase2Factor = model.CharachterPlayer?.Phase2Factor,
                WorkExperience = model.CharachterPlayer?.WorkExperience,
                Job = model.CharachterPlayer?.Job,
                F1GrossMonthly = model.CharachterPlayer?.F1GrossMonthly,
                F1NetMonthly = model.CharachterPlayer?.F1NetMonthly,
                F2GrossMonthly = model.CharachterPlayer?.F2GrossMonthly,
                F2NetMonthly = model.CharachterPlayer?.F2NetMonthly,
                NetPension = model.CharachterPlayer?.NetPension,
                EmployeeBenefits = model.CharachterPlayer?.EmployeeBenefits,
                SupportParents = model.CharachterPlayer?.SupportParents,
                NumberChildren = model.CharachterPlayer?.NumberChildren,
                SupportPartnerParents = model.CharachterPlayer?.SupportPartnerParents,
                SfVolunteerwork = model.CharachterPlayer?.SfVolunteerwork,
                SfSocialLife = model.CharachterPlayer?.SfSocialLife,
                SfFamilyTime = model.CharachterPlayer?.SfFamilyTime,
                SfEducationTraining = model.CharachterPlayer?.SfEducationTraining,
                SfStudentjobSpend = model.CharachterPlayer?.SfStudentjobSpend,
                SfStudentjobSave = model.CharachterPlayer?.SfStudentjobSave,
                SfHealthyLiving = model.CharachterPlayer?.SfHealthyLiving
            };
        }


        public static PlayerModel FromEntityToModel(this Player entity)
        {
            return new PlayerModel
            {
                Id = entity.Id,
                TeamId = entity.TeamId.Value,
                Name = entity.Name,
                InvestorsProfile = entity.InvestorProfile,
                EventCard1Name = entity.EventCard1Name,
                EventCard1Impact = entity.EventCard1Impact,
                EventCard2Name = entity.EventCard2Name,
                EventCard2Impact = entity.EventCard2Impact,
                EventCard3Name = entity.EventCard3Name,
                EventCard3Impact = entity.EventCard3Impact,
                CharachterPlayer = entity.AsModel()
            };
        }
    }

}

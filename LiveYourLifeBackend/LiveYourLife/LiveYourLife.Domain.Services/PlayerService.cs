using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Api.Contracts.ResponseContracts;
using LiveYourLife.Domain.Services.Interfaces;
using LiveYourLife.Domain.Services.Mapping;
using LiveYourLife.Persistence.Interfaces;

namespace LiveYourLife.Domain.Services
{
    public class PlayerService(IPlayerRepository _repository)
        : IPlayerService
    {
        // refactor later createplayer and jointeam are not needed
        public async Task<PlayerResponseContract> GetByIdAsync(Guid id)
        {
            var player = await _repository.GetByIdAsync(id);
            return player.FromEntityToModel().AsContract();
        }

        public Task<PlayerResponseContract> CreatePlayer(PlayerRequestContract contract)
        {
            throw new NotImplementedException();
        }

        public Task JoinTeam(Guid teamid, PlayerRequestContract contract)
        {
            throw new NotImplementedException();
        }

        public async Task<PlayerResponseContract> UpdateTeamIdAsync(UpdateTeamIdRequest contract)
        {
            var player = await _repository.GetByIdAsync(contract.PlayerId);

            player.TeamId = contract.TeamId;

            var result = await _repository.UpdatePlayerAsync(player);

            return result.FromEntityToModel().AsContract();
        }

        public async Task UpdatePlayerAsync(UpdatePlayerRequestContract contract)
        {
            var player = await _repository.GetByIdAsync(contract.PlayerId);

            if (player == null)
                throw new ArgumentNullException("Player not found.");

            if (contract.InvestorProfile.HasValue)
                player.InvestorProfile = contract.InvestorProfile.Value;

            await _repository.UpdatePlayerAsync(player);
        }

        public async Task<int?> UpdateInvestorsProfileScore(
            UpdateInvestorsprofileRequestContract contract
        )
        {
            var player = await _repository.GetByIdAsync(contract.PlayerId);

            if (player is null)
                throw new ArgumentNullException("player not found");

            player.InvestorProfile = contract.Score;

            var updatedPlayer = await _repository.UpdatePlayerAsync(player);

            return updatedPlayer.InvestorProfile;
        }

        public async Task<PlayerResponseContract> UpdatePlayerSF(
            UpdatePlayerCharacterSFRequest contract
        )
        {
            var player = await _repository.GetByIdAsync(contract.PlayerId);

            if (player is null)
                throw new ArgumentNullException("player not found");

            if (contract.SfEducationTraining.HasValue)
                player.SfEducationTraining = contract.SfEducationTraining.Value;

            if (contract.SfFamilyTime.HasValue)
                player.SfFamilyTime = contract.SfFamilyTime.Value;

            if (contract.SfHealthyLiving.HasValue)
                player.SfHealthyLiving = contract.SfHealthyLiving.Value;

            if (contract.SfSocialLife.HasValue)
                player.SfSocialLife = contract.SfSocialLife.Value;

            if (contract.SfStudentjobSave.HasValue)
                player.SfStudentjobSave = contract.SfStudentjobSave.Value;

            if (contract.SfStudentjobSpend.HasValue)
                player.SfStudentjobSpend = contract.SfStudentjobSpend.Value;

            if (contract.SfVolunteerwork.HasValue)
                player.SfVolunteerwork = contract.SfVolunteerwork.Value;

            await _repository.UpdatePlayerAsync(player);

            return player.FromEntityToModel().AsContract();
        }

        public async Task UpdatePhase3Rolls(UpdatePhase3RollsRequest contract)
        {
            var player = await _repository.GetByIdAsync(contract.PlayerId);

            if (player is null)
                throw new KeyNotFoundException("Player not found");

            if (contract.NumberChildren.HasValue)
                player.NumberChildren = contract.NumberChildren.Value;

            if (contract.SupportPartnerParents.HasValue)
                player.SupportPartnerParents = contract.SupportPartnerParents.Value;

            await _repository.UpdatePlayerAsync(player);
        }
    }
}

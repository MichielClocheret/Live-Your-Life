using System;
using LiveYourLife.Domain.Model;
using LiveYourLife.Domain.Services.Interfaces;
using LiveYourLife.Persistence.Entities;
using LiveYourLife.Persistence.Interfaces;

namespace LiveYourLife.Domain.Services;

public class GameService(
    ILobbyRepository lobbyRepository,
    IPlayerRepository playerRepository,
    IPersonaRepository personaRepository
) : IGameService
{
    public async Task GeefPersonaAanElkePlayer_InElkTeam_InLobby(Guid lobbyId)
    {
        var currentLobby = await lobbyRepository.GetLobbyAsync(lobbyId);

        // Haal elke team in lboby op
        var teams = currentLobby.Teams;

        foreach (var team in teams)
        {
            // Voor elke speler dat je ziet in het team, geef een random persona, zet dan de personaId in de gebruiktePersonas lijst.
            // Controleer telkens of de gegeven persona al dan niet gebruikt is in dat team.
            var players = await playerRepository.GetPlayersByTeamIdAsync(team.Id);
            var gebruiktePersonas = new List<int>();

            foreach (var player in players)
            {
                // Skip players that already have a persona assigned
                if (!string.IsNullOrEmpty(player.PersonaName) && personaRepository.GetByName(player.PersonaName) != null)
                {
                    var existing = personaRepository.GetByName(player.PersonaName)!;
                    gebruiktePersonas.Add(existing.Id);
                    continue;
                }

                var persona = personaRepository.KrijgRandomPersona(gebruiktePersonas);
                gebruiktePersonas.Add(persona.Id);

                player.PersonaName = persona.Name;
                player.Phase1Factor = persona.Fase1Factor;
                player.Phase2Factor = persona.Fase2Factor;
                player.Degree = persona.Study;
                player.Interest1 = persona.Interesse_1;
                player.Interest2 = persona.Interesse_2;
                player.FamilyInfo = persona.Info_1;
                player.DreamInfo = persona.Info_2;
                player.WorkExperience = persona.WorkExperienceInYears;
                player.EmployeeBenefits = string.Join(
                        "; ",
                        persona.EmployeeBenefits_1 ?? "",
                        persona.EmployeeBenefits_2 ?? ""
                    )
                    .Trim();
                player.SupportParents = string.Join(
                        "; ",
                        persona.Fase1_SupportFromParents ?? "",
                        persona.Fase2_SupportFromParents ?? ""
                    )
                    .Trim();
                player.SfEducationTraining = persona.SfEducationTraining;
                player.SfFamilyTime = persona.SfFamilyTime;
                player.SfHealthyLiving = persona.SfHealthyLiving;
                player.SfSocialLife = persona.SfSocialLife;
                player.SfStudentjobSave = persona.SfStudentjobSave;
                player.SfStudentjobSpend = persona.SfStudentjobSpend;
                player.SfVolunteerwork = persona.SfVolunteerwork;
                player.Job = null;

                await playerRepository.UpdatePlayerAsync(player);
            }
        }
    }

    public async Task AssignJobToPersona(Guid playerId, int worp)
    {
        if (worp < 1 || worp > 6)
            throw new ArgumentException("Worp moet tussen 1 en 6 liggen.");

        var player = await playerRepository.GetByIdAsync(playerId)
            ?? throw new KeyNotFoundException("Player niet gevonden");

        var persona =
            personaRepository.GetByName(player.PersonaName ?? string.Empty)
            ?? throw new KeyNotFoundException("Persona niet gevonden");

        var chosenJob = persona.PossibleJobs.Count switch
        {
            3 => worp switch
            {
                1 or 2 => persona.PossibleJobs[0],
                3 or 4 => persona.PossibleJobs[1],
                5 or 6 => persona.PossibleJobs[2],
                _ => throw new InvalidOperationException("Incorrecte waarde: alleen tussen 1 - 6"),
            },
            2 => worp switch
            {
                1 or 2 or 5 => persona.PossibleJobs[0],
                3 or 4 or 6 => persona.PossibleJobs[1],
                _ => throw new InvalidOperationException("Incorrecte waarde: alleen tussen 1 - 6"),
            },
            1 => persona.PossibleJobs[0],
            _ => throw new InvalidOperationException(
                "Persona heeft te weinig jobs om te dobellen."
            ),
        };

        // Wijzigt de characterplayer job
        player.Job = chosenJob.JobName;
        player.F1GrossMonthly = chosenJob.Fase1_BrutoMaandloon;
        player.F1NetMonthly = chosenJob.Fase1_NettoMaandloon;
        player.F2GrossMonthly = chosenJob.Fase2_BrutoMaandloon;
        player.F2NetMonthly = chosenJob.Fase2_NettoMaandloon;
        player.NetPension = chosenJob.NettoPensioen;

        await playerRepository.UpdatePlayerAsync(player);
    }
}

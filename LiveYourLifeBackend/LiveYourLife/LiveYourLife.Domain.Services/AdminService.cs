
using LiveYourLife.Persistence.Interfaces;

public class AdminService(IAdminRepository adminRepository) : IAdminService
{

    public AdminResponseContract Create(AdminRequestContract adminToMake)
    {
        var model = adminToMake.AsModel();

        adminRepository.Add(model);

        return model.AsContract();
    }

    public AdminResponseContract? GetById(Guid id)
    {
        return adminRepository.GetById(id)?.AsContract();
    }

    public string DocentCreationEmail(string docentName, string Password)
    {
        return $@"
            <h2>Welkom {docentName}</h2>
            <p>Je docent account is aangemaakt.</p>

            <p>je kunt inloggen met de volgende gegevens:</p>
            <p>Gebruikersnaam: {docentName}</p>
            <p>Wachtwoord: {Password}</p>
            ";
    }
}
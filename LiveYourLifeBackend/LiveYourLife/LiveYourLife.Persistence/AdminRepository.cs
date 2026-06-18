using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Interfaces;

public class AdminRepository : IAdminRepository
{
    private readonly Dictionary<Guid, AdminModel> _admins = new();

    public Guid Add(AdminModel adminToMake)
    {
        adminToMake.Id = Guid.NewGuid();
        _admins[adminToMake.Id] = adminToMake;
        return adminToMake.Id;
    }

    public AdminModel? GetById(Guid id)
    {
        return _admins.Where(a => a.Key == id).Select(a => a.Value).FirstOrDefault();
    }
}
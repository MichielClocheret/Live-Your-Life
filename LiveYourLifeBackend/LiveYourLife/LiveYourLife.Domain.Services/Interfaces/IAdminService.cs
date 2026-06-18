using System.Runtime.InteropServices;

public interface IAdminService
{
    AdminResponseContract Create(AdminRequestContract adminToMake);

    AdminResponseContract? GetById(Guid id);

    public string DocentCreationEmail(string docentName, string Password);
}
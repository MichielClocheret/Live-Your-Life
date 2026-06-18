using System;
using LiveYourLife.Domain.Model;

namespace LiveYourLife.Persistence.Interfaces;
public interface IAdminRepository
{
    Guid Add(AdminModel adminToMake);

    AdminModel? GetById(Guid id);
}
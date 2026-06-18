using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Domain.Services.Interfaces
{
    public interface IDiceService
    {
        int Rol();
        int RolTotGeldigeWorp(int maxGeldigeWorp);
    }
}

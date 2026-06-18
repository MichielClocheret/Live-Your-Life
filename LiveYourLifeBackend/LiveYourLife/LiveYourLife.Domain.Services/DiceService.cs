using System;
using LiveYourLife.Domain.Services.Interfaces;

namespace LiveYourLife.Domain.Services;

public class DiceService : IDiceService
{
    private readonly Random _random = Random.Shared;

    public int Rol() => _random.Next(1, 7); //1-6

    public int RolTotGeldigeWorp(int maxGeldigeWorp)
    {
        if (maxGeldigeWorp is < 1 or > 6)
            throw new ArgumentException("Dobbelsteen resultaat buiten bereik (1-6)");

        int resultaat;
        do
        {
            resultaat = Rol();
        }
        while (resultaat > maxGeldigeWorp);

        return resultaat;
    }
}

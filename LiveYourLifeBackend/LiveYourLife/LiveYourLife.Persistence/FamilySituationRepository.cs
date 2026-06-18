using System;
using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Interfaces;
using Microsoft.EntityFrameworkCore.Query;

namespace LiveYourLife.Persistence;

public class FamilySituationRepository : IFamilySituationRepository
{


    //partnermodel aangemaakt omdat het 2 values moet meegeven is een record wel dus kleiner voor performance
    //hier wordt op basis van de roll de wage en support van partner parents support meegegeven in de record.
    public PartnerModel GetPartner_Wage_Support(int roll)
    {
        var supportPartner = roll switch
        {
            1 => new PartnerModel(0m, 0m),
            2 => new PartnerModel(1900m, 45000m),
            3 => new PartnerModel(2250m, 70000m),
            4 => new PartnerModel(2560m, 65000m),
            5 => new PartnerModel(2720m, 75000m),
            6 => new PartnerModel(2900m, 55000m),
            _ => new PartnerModel(0m, 0m)
        };

        return supportPartner;
    }

    //kinderen krijgen op basis van een roll , geen model nodig omdat het gewoon int input naar int output gaat
    //Switch statement compact geschreven dus 1 krijgt 0 terug , 2 tot 3 krijgt 1 terug, 4-5 krijgt 2 terug en 6 krijgt 3 terug , default naar 0
    public int GetKidsByRoll(int roll)
    {
        var kids = roll switch
        {
            1 => 0,
            >= 2 and <= 3 => 1,
            >= 4 and <= 5 => 2,
            6 => 3,
            _ => 0
        };

        return kids;
    }

}

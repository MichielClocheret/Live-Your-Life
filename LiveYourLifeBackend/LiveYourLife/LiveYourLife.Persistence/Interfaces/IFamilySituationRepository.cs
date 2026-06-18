using System;
using LiveYourLife.Domain.Model;

namespace LiveYourLife.Persistence.Interfaces;

public interface IFamilySituationRepository
{
    int GetKidsByRoll(int roll);
    PartnerModel GetPartner_Wage_Support(int roll);

}

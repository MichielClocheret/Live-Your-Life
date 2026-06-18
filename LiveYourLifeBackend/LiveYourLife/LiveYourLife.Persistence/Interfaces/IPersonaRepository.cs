using System;
using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Entities;

namespace LiveYourLife.Persistence.Interfaces;

public interface IPersonaRepository
{
    IEnumerable<PersonaModel> GetAll();
    PersonaModel? GetById(int id);
    PersonaModel? GetByName(string name);
    PersonaModel KrijgRandomPersona(IEnumerable<int> reedsGebruiktePersonas);
}

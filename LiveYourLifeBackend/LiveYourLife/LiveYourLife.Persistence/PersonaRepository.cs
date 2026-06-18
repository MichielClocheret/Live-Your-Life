using System;
using LiveYourLife.Domain.Model;
using LiveYourLife.Persistence.Interfaces;

namespace LiveYourLife.Persistence;

public class PersonaRepository : IPersonaRepository
{
    private readonly List<PersonaModel> _personas;

    public PersonaRepository()
    {
        _personas = new List<PersonaModel>
        {
            // Nina
            new PersonaModel
            {
                Id = 1,
                Fase1Factor = 2.0,
                Fase2Factor = 2.3,
                Name = "Nina",
                Age = 20,
                Study = "Bachelor's in journalism",
                Interesse_1 = "Reading",
                Interesse_2 = "Family",
                Info_1 = "Has 2 younger sisters, 1 of whom has autism",
                Info_2 = "Dreams of becoming a newsreader",
                Info_3 = "",
                WorkExperienceInYears = 7,
                EmployeeBenefits_1 = "",
                EmployeeBenefits_2 = "",
                Fase1_SupportFromParents = "",
                Fase2_Kids = 0,
                Fase2_SupportFromParents = "",
                SfVolunteerwork = 0,
                SfSocialLife = 0,
                SfFamilyTime = 2,
                SfEducationTraining = 0,
                SfStudentjobSpend = 0,
                SfStudentjobSave = 0,
                SfHealthyLiving = 0,

                PossibleJobs = new List<JobModel>
                {
                    new()
                    {
                        JobName = "Communicatiemedewerker",
                        DiceRange = "1-2",
                        Fase1_BrutoMaandloon = 2450.00m,
                        Fase1_NettoMaandloon = 1854.00m,
                        Fase2_BrutoMaandloon = 2975.00m,
                        Fase2_NettoMaandloon = 1981.00m,
                        NettoPensioen = 2375.00m,
                    },
                    new()
                    {
                        JobName = "Redactiemedewerker",
                        DiceRange = "3-4",
                        Fase1_BrutoMaandloon = 2517.00m,
                        Fase1_NettoMaandloon = 1869.00m,
                        Fase2_BrutoMaandloon = 3108.00m,
                        Fase2_NettoMaandloon = 2037.00m,
                        NettoPensioen = 2317.00m,
                    },
                    new()
                    {
                        JobName = "Communicatieverantwoordelijke",
                        DiceRange = "5-6",
                        Fase1_BrutoMaandloon = 3067.00m,
                        Fase1_NettoMaandloon = 2023.00m,
                        Fase2_BrutoMaandloon = 3625.00m,
                        Fase2_NettoMaandloon = 2264.00m,
                        NettoPensioen = 2211.00m,
                    },
                },
            },
            // Dounia
            new PersonaModel
            {
                Id = 2,
                Fase1Factor = 1.9,
                Fase2Factor = 2.1,
                Name = "Dounia",
                Age = 21,
                Study = "Bachelor's in interior design",
                Interesse_1 = "Fashion",
                Interesse_2 = "Likes visiting cities",
                Info_1 = "Her mother is an architect",
                Info_2 = "Is an only child",
                Info_3 = "",
                WorkExperienceInYears = 7,
                EmployeeBenefits_1 = "",
                EmployeeBenefits_2 = "",
                Fase1_SupportFromParents = "50000,00",
                Fase2_Kids = 0,
                Fase2_SupportFromParents = "",
                SfVolunteerwork = 0,
                SfSocialLife = 0,
                SfFamilyTime = 0,
                SfEducationTraining = 0,
                SfStudentjobSpend = 1,
                SfStudentjobSave = 0,
                SfHealthyLiving = 1,

                PossibleJobs = new List<JobModel>
                {
                    new()
                    {
                        JobName = "Medewerker interieurwinkel",
                        DiceRange = "1-2",
                        Fase1_BrutoMaandloon = 2683.00m,
                        Fase1_NettoMaandloon = 1922.00m,
                        Fase2_BrutoMaandloon = 3233.00m,
                        Fase2_NettoMaandloon = 2116.00m,
                        NettoPensioen = 1940.00m,
                    },
                    new()
                    {
                        JobName = "Ontwerper",
                        DiceRange = "3-4",
                        Fase1_BrutoMaandloon = 2783.00m,
                        Fase1_NettoMaandloon = 1940.00m,
                        Fase2_BrutoMaandloon = 3316.00m,
                        Fase2_NettoMaandloon = 2151.00m,
                        NettoPensioen = 1990.00m,
                    },
                    new()
                    {
                        JobName = "Zelfstandig interieurvormgever",
                        DiceRange = "5-6",
                        Fase1_BrutoMaandloon = 2783.00m,
                        Fase1_NettoMaandloon = 1940.00m,
                        Fase2_BrutoMaandloon = 3316.00m,
                        Fase2_NettoMaandloon = 2151.00m,
                        NettoPensioen = 1492.00m,
                    },
                },
            },
            // Brent
            new PersonaModel
            {
                Id = 3,
                Fase1Factor = 1.5,
                Fase2Factor = 1.7,
                Name = "Brent",
                Age = 19,
                Study = "Diploma in home automation",
                Interesse_1 = "Friends",
                Interesse_2 = "Enjoying life",
                Info_1 = "His father died 6 years ago",
                Info_2 = "Was struggling for a while",
                Info_3 = "",
                WorkExperienceInYears = 10,
                EmployeeBenefits_1 = "",
                EmployeeBenefits_2 = "",
                Fase1_SupportFromParents = "35000,000",
                Fase2_Kids = 0,
                Fase2_SupportFromParents = "",
                SfVolunteerwork = 0,
                SfSocialLife = 1,
                SfFamilyTime = 0,
                SfEducationTraining = 0,
                SfStudentjobSpend = 0,
                SfStudentjobSave = 0,
                SfHealthyLiving = 1,

                PossibleJobs = new List<JobModel>
                {
                    new()
                    {
                        JobName = "Independent home automation installer",
                        DiceRange = "1-2",
                        Fase1_BrutoMaandloon = 2300.00m,
                        Fase1_NettoMaandloon = 1500.00m,
                        Fase2_BrutoMaandloon = 2700.00m,
                        Fase2_NettoMaandloon = 1902.00m,
                        NettoPensioen = 1215.00m,
                    },
                    new()
                    {
                        JobName = "Home automation installer",
                        DiceRange = "3-4",
                        Fase1_BrutoMaandloon = 2566.00m,
                        Fase1_NettoMaandloon = 1893.00m,
                        Fase2_BrutoMaandloon = 3233.00m,
                        Fase2_NettoMaandloon = 2116.00m,
                        NettoPensioen = 1940.00m,
                    },
                    new()
                    {
                        JobName = "Alarm installer",
                        DiceRange = "5-6",
                        Fase1_BrutoMaandloon = 3083.00m,
                        Fase1_NettoMaandloon = 2052.00m,
                        Fase2_BrutoMaandloon = 3608.00m,
                        Fase2_NettoMaandloon = 2279.00m,
                        NettoPensioen = 2165.00m,
                    },
                },
            },
            // Rik
            new PersonaModel
            {
                Id = 4,
                Fase1Factor = 2.0,
                Fase2Factor = 2.3,
                Name = "Rik",
                Age = 22,
                Study = "Master's in commercial engineering",
                Interesse_1 = "Sports cars",
                Interesse_2 = "Luxury",
                Info_1 = "Is very ambitious",
                Info_2 = "Both his parents have senior position",
                Info_3 = "Comes from a wealthy family",
                WorkExperienceInYears = 6,
                EmployeeBenefits_1 =
                    "Metals project leader: company car, comprehensive insurance and hospitalisation insurance",
                EmployeeBenefits_2 = "Other job: /",
                Fase1_SupportFromParents = "Allowed to live in parents flat",
                Fase2_Kids = 0,
                Fase2_SupportFromParents = "",
                SfVolunteerwork = 0,
                SfSocialLife = 1,
                SfFamilyTime = 0,
                SfEducationTraining = 1,
                SfStudentjobSpend = 0,
                SfStudentjobSave = 0,
                SfHealthyLiving = 0,

                PossibleJobs = new List<JobModel>
                {
                    new()
                    {
                        JobName = "Bank relationship manager",
                        DiceRange = "1-2",
                        Fase1_BrutoMaandloon = 2616.00m,
                        Fase1_NettoMaandloon = 1900.00m,
                        Fase2_BrutoMaandloon = 3183.00m,
                        Fase2_NettoMaandloon = 2094.00m,
                        NettoPensioen = 1910.00m,
                    },
                    new()
                    {
                        JobName = "Manager (selfemployed)",
                        DiceRange = "3-4",
                        Fase1_BrutoMaandloon = 2700.00m,
                        Fase1_NettoMaandloon = 1902.00m,
                        Fase2_BrutoMaandloon = 3240.00m,
                        Fase2_NettoMaandloon = 2100.00m,
                        NettoPensioen = 1458.00m,
                    },
                    new()
                    {
                        JobName = "Metals project leader",
                        DiceRange = "5-6",
                        Fase1_BrutoMaandloon = 3241.00m,
                        Fase1_NettoMaandloon = 2123.00m,
                        Fase2_BrutoMaandloon = 3833.00m,
                        Fase2_NettoMaandloon = 2378.00m,
                        NettoPensioen = 2300.00m,
                    },
                },
            },
            // Ishan
            new PersonaModel
            {
                Id = 5,
                Fase1Factor = 1.4,
                Fase2Factor = 1.6,
                Name = "Ishan",
                Age = 21,
                Study = "Master's in industrial engineering",
                Interesse_1 = "Art",
                Interesse_2 = "Culture",
                Info_1 = "Feels under pressure from parents",
                Info_2 =
                    "Parents and grandparents have worked extremely hard to achieve their goals",
                Info_3 = "",
                WorkExperienceInYears = 6,
                EmployeeBenefits_1 = "",
                EmployeeBenefits_2 = "",
                Fase1_SupportFromParents = "75000,00",
                Fase2_Kids = 0,
                Fase2_SupportFromParents = "",
                SfVolunteerwork = 1,
                SfSocialLife = 0,
                SfFamilyTime = 0,
                SfEducationTraining = 1,
                SfStudentjobSpend = 0,
                SfStudentjobSave = 0,
                SfHealthyLiving = 0,

                PossibleJobs = new List<JobModel>
                {
                    new()
                    {
                        JobName = "Project manager",
                        DiceRange = "1-2",
                        Fase1_BrutoMaandloon = 3125.00m,
                        Fase1_NettoMaandloon = 2066.00m,
                        Fase2_BrutoMaandloon = 3683.00m,
                        Fase2_NettoMaandloon = 2314.00m,
                        NettoPensioen = 2210.00m,
                    },
                    new()
                    {
                        JobName = "LAD engineer",
                        DiceRange = "3-4",
                        Fase1_BrutoMaandloon = 3316.00m,
                        Fase1_NettoMaandloon = 2152.00m,
                        Fase2_BrutoMaandloon = 3958.00m,
                        Fase2_NettoMaandloon = 2435.00m,
                        NettoPensioen = 2375.00m,
                    },
                    new()
                    {
                        JobName = "Maintenance engineer",
                        DiceRange = "5-6",
                        Fase1_BrutoMaandloon = 3316.00m,
                        Fase1_NettoMaandloon = 2152.00m,
                        Fase2_BrutoMaandloon = 3958.00m,
                        Fase2_NettoMaandloon = 2435.00m,
                        NettoPensioen = 2375.00m,
                    },
                },
            },
            // Lena
            new PersonaModel
            {
                Id = 6,
                Fase1Factor = 1.2,
                Fase2Factor = 1.4,
                Name = "Lena",
                Age = 18,
                Study = "Diploma in beauty therapy",
                Interesse_1 = "Beauty and care",
                Interesse_2 = "Social media",
                Info_1 = "Part of a recently blended family",
                Info_2 = "Has 1 older brother and 3 younger sisters",
                Info_3 = "",
                WorkExperienceInYears = 11,
                EmployeeBenefits_1 = "",
                EmployeeBenefits_2 = "",
                Fase1_SupportFromParents = "40000,00",
                Fase2_Kids = 0,
                Fase2_SupportFromParents = "",
                SfVolunteerwork = 0,
                SfSocialLife = 0,
                SfFamilyTime = 1,
                SfEducationTraining = 0,
                SfStudentjobSpend = 0,
                SfStudentjobSave = 0,
                SfHealthyLiving = 1,

                PossibleJobs = new List<JobModel>
                {
                    new()
                    {
                        JobName = "Pedicure salon",
                        DiceRange = "1-2",
                        Fase1_BrutoMaandloon = 1426.00m,
                        Fase1_NettoMaandloon = 1426.00m,
                        Fase2_BrutoMaandloon = 1791.00m,
                        Fase2_NettoMaandloon = 1676.00m,
                        NettoPensioen = 1074.00m,
                    },
                    new()
                    {
                        JobName = "Beautician",
                        DiceRange = "3-4",
                        Fase1_BrutoMaandloon = 1695.00m,
                        Fase1_NettoMaandloon = 1615.00m,
                        Fase2_BrutoMaandloon = 2422.00m,
                        Fase2_NettoMaandloon = 1770.00m,
                        NettoPensioen = 1453.00m,
                    },
                    new()
                    {
                        JobName = "Independent manicurist",
                        DiceRange = "5-6",
                        Fase1_BrutoMaandloon = 1695.00m,
                        Fase1_NettoMaandloon = 1615.00m,
                        Fase2_BrutoMaandloon = 2422.00m,
                        Fase2_NettoMaandloon = 1770.00m,
                        NettoPensioen = 1089.00m,
                    },
                },
            },
            // Yassin
            new PersonaModel
            {
                Id = 7,
                Fase1Factor = 1.3,
                Fase2Factor = 1.5,
                Name = "Yassin",
                Age = 20,
                Study = "Bachelor's in social work",
                Interesse_1 = "Volunteer work",
                Interesse_2 = "Leader of youth group",
                Info_1 = "Does volunteer work",
                Info_2 = "Speaks different languages",
                Info_3 = "",
                WorkExperienceInYears = 7,
                EmployeeBenefits_1 = "Free public transport",
                EmployeeBenefits_2 = "",
                Fase1_SupportFromParents = "30000,00",
                Fase2_Kids = 0,
                Fase2_SupportFromParents = "",
                SfVolunteerwork = 1,
                SfSocialLife = 0,
                SfFamilyTime = 1,
                SfEducationTraining = 0,
                SfStudentjobSpend = 0,
                SfStudentjobSave = 0,
                SfHealthyLiving = 0,

                PossibleJobs = new List<JobModel>
                {
                    new()
                    {
                        JobName = "Social worker",
                        DiceRange = "1-2",
                        Fase1_BrutoMaandloon = 2461.00m,
                        Fase1_NettoMaandloon = 1842.00m,
                        Fase2_BrutoMaandloon = 2864.00m,
                        Fase2_NettoMaandloon = 1941.00m,
                        NettoPensioen = 1718.00m,
                    },
                    new()
                    {
                        JobName = "HR assistant",
                        DiceRange = "3-4",
                        Fase1_BrutoMaandloon = 2791.00m,
                        Fase1_NettoMaandloon = 1623.00m,
                        Fase2_BrutoMaandloon = 3316.00m,
                        Fase2_NettoMaandloon = 2130.00m,
                        NettoPensioen = 1990.00m,
                    },
                    new()
                    {
                        JobName = "Job coach",
                        DiceRange = "5-6",
                        Fase1_BrutoMaandloon = 3066.00m,
                        Fase1_NettoMaandloon = 2046.00m,
                        Fase2_BrutoMaandloon = 3616.00m,
                        Fase2_NettoMaandloon = 2286.00m,
                        NettoPensioen = 2170.00m,
                    },
                },
            },
            // Emma
            new PersonaModel
            {
                Id = 8,
                Fase1Factor = 1.7,
                Fase2Factor = 1.9,
                Name = "Emma",
                Age = 18,
                Study = "Diploma in IT management",
                Interesse_1 = "Latest technologies",
                Interesse_2 = "Gaming",
                Info_1 = "Motor disability due to spina bifida",
                Info_2 = "Is a real go-getter",
                Info_3 = "",
                WorkExperienceInYears = 11,
                EmployeeBenefits_1 = "Free public transport",
                EmployeeBenefits_2 = "",
                Fase1_SupportFromParents = "25000,00",
                Fase2_Kids = 0,
                Fase2_SupportFromParents = "",
                SfVolunteerwork = 0,
                SfSocialLife = 0,
                SfFamilyTime = 1,
                SfEducationTraining = 1,
                SfStudentjobSpend = 0,
                SfStudentjobSave = 0,
                SfHealthyLiving = 0,

                PossibleJobs = new List<JobModel>
                {
                    new()
                    {
                        JobName = "Electronics shop",
                        DiceRange = "1-2",
                        Fase1_BrutoMaandloon = 2683.00m,
                        Fase1_NettoMaandloon = 1922.00m,
                        Fase2_BrutoMaandloon = 3233.00m,
                        Fase2_NettoMaandloon = 2116.00m,
                        NettoPensioen = 1940.00m,
                    },
                    new()
                    {
                        JobName = "Helpdesk employee ",
                        DiceRange = "3-4",
                        Fase1_BrutoMaandloon = 3241.00m,
                        Fase1_NettoMaandloon = 2101.00m,
                        Fase2_BrutoMaandloon = 3833.00m,
                        Fase2_NettoMaandloon = 2356.00m,
                        NettoPensioen = 2300.00m,
                    },
                    new()
                    {
                        JobName = "Data analyst",
                        DiceRange = "5-6",
                        Fase1_BrutoMaandloon = 3350.00m,
                        Fase1_NettoMaandloon = 2144.00m,
                        Fase2_BrutoMaandloon = 3966.00m,
                        Fase2_NettoMaandloon = 2420.00m,
                        NettoPensioen = 2380.00m,
                    },
                },
            },
            // Ujana
            new PersonaModel
            {
                Id = 9,
                Fase1Factor = 1.8,
                Fase2Factor = 2.1,
                Name = "Ujana",
                Age = 21,
                Study = "Master's in veterinary medicine",
                Interesse_1 = "Nature",
                Interesse_2 = "Adventure travels",
                Info_1 = "Volunteer work",
                Info_2 = "After her degree, wants to explore the world",
                Info_3 = "No desire to commit yet",
                WorkExperienceInYears = 5,
                EmployeeBenefits_1 = "",
                EmployeeBenefits_2 = "",
                Fase1_SupportFromParents = "25000,00",
                Fase2_Kids = 0,
                Fase2_SupportFromParents = "",
                SfVolunteerwork = 1,
                SfSocialLife = 0,
                SfFamilyTime = 0,
                SfEducationTraining = 0,
                SfStudentjobSpend = 1,
                SfStudentjobSave = 0,
                SfHealthyLiving = 0,

                PossibleJobs = new List<JobModel>
                {
                    new()
                    {
                        JobName = "Animal shelter employee",
                        DiceRange = "1-2",
                        Fase1_BrutoMaandloon = 1500.00m,
                        Fase1_NettoMaandloon = 1452.00m,
                        Fase2_BrutoMaandloon = 1800.00m,
                        Fase2_NettoMaandloon = 1652.00m,
                        NettoPensioen = 1080.00m,
                    },
                    new()
                    {
                        JobName = "Animal welfare breeding company manager",
                        DiceRange = "3-4",
                        Fase1_BrutoMaandloon = 2252.00m,
                        Fase1_NettoMaandloon = 1813.00m,
                        Fase2_BrutoMaandloon = 2995.00m,
                        Fase2_NettoMaandloon = 2013.00m,
                        NettoPensioen = 1797.00m,
                    },
                    new()
                    {
                        JobName = "Veterinarian",
                        DiceRange = "5-6",
                        Fase1_BrutoMaandloon = 3879.00m,
                        Fase1_NettoMaandloon = 2382.00m,
                        Fase2_BrutoMaandloon = 4159.00m,
                        Fase2_NettoMaandloon = 2499.00m,
                        NettoPensioen = 2495.00m,
                    },
                },
            },
            // Stijn
            new PersonaModel
            {
                Id = 10,
                Fase1Factor = 1.7,
                Fase2Factor = 1.9,
                Name = "Stijn",
                Age = 19,
                Study = "Did not finish secondary education",
                Interesse_1 = "Sport",
                Interesse_2 = "Social life",
                Info_1 = "Wants to earn money to support his sick mother",
                Info_2 = "Would like to have a big family",
                Info_3 = "",
                WorkExperienceInYears = 11,
                EmployeeBenefits_1 = "",
                EmployeeBenefits_2 = "",
                Fase1_SupportFromParents = "",
                Fase2_Kids = 0,
                Fase2_SupportFromParents = "",
                SfVolunteerwork = 0,
                SfSocialLife = 0,
                SfFamilyTime = 1,
                SfEducationTraining = 0,
                SfStudentjobSpend = 0,
                SfStudentjobSave = 1,
                SfHealthyLiving = 0,

                PossibleJobs = new List<JobModel>
                {
                    new()
                    {
                        JobName = "Bartender",
                        DiceRange = "1-2",
                        Fase1_BrutoMaandloon = 2103.00m,
                        Fase1_NettoMaandloon = 1753.00m,
                        Fase2_BrutoMaandloon = 2210.00m,
                        Fase2_NettoMaandloon = 1780.00m,
                        NettoPensioen = 1326.00m,
                    },
                    new()
                    {
                        JobName = "Own renovation company",
                        DiceRange = "3-4",
                        Fase1_BrutoMaandloon = 2700.00m,
                        Fase1_NettoMaandloon = 1902.00m,
                        Fase2_BrutoMaandloon = 3240.00m,
                        Fase2_NettoMaandloon = 2100.00m,
                        NettoPensioen = 1458.00m,
                    },

                    // TODO: Exception roll 5-6 (wrs niet in repo).
                    // Stijn heeft maar keuze uit 2 jobs.
                },
            },
        };
    }

    public IEnumerable<PersonaModel> GetAll() => _personas.AsReadOnly();

    public PersonaModel? GetById(int id) => _personas.FirstOrDefault(p => p.Id == id);

    public PersonaModel? GetByName(string name)
    {
        return _personas.FirstOrDefault(p =>
            string.Equals(p.Name, name, StringComparison.OrdinalIgnoreCase)
        );
    }

    public PersonaModel KrijgRandomPersona(IEnumerable<int> reedsGebruiktePersonas)
    {
        var vrijePersonas = _personas
            .Where(persona => !reedsGebruiktePersonas.Contains(persona.Id))
            .ToList();

        if (!vrijePersonas.Any())
            throw new Exception(
                "Te weinig personas voor het aantal spelers in team. (Elke speler in team andere persona)"
            );

        var random = new Random();
        int index = random.Next(vrijePersonas.Count);
        return vrijePersonas[index];
    }
}

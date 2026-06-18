using System;

namespace LiveYourLife.Api.Contracts.ResponseContracts;

public class PersonaResponse
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Age { get; set; }
    public string Study { get; set; } = string.Empty;
    public string Info_1 { get; set; } = string.Empty;
    public string Info_2 { get; set; } = string.Empty;
    public string Info_3 { get; set; } = string.Empty;
    public string Interesse_1 { get; set; } = string.Empty;
    public string Interesse_2 { get; set; } = string.Empty;
    public string ExtraLegaalVoordeel_1 { get; set; } = string.Empty;
    public string ExtraLegaalVoordeel_2 { get; set; } = string.Empty;
    public string Fase1_SteunOuders { get; set; } = string.Empty;
    public int Fase2_Kids { get; set; }
    public string Fase2_SteunOuders { get; set; } = string.Empty;

    // Alleen sturen als job al gekozen is
    public ChosenJobResponse? ChosenJob { get; set; }
}

public class ChosenJobResponse
{
    public string Name { get; set; } = string.Empty;
    public decimal Fase1_NettoMaandloon { get; set; }
    public decimal Fase2_NettoMaandloon { get; set; }
    public decimal NettoPensioen { get; set; }
}

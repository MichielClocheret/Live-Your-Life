using LiveYourLife.Domain.Model;

public static class AdminMappingExtensions
{
    public static AdminModel AsModel(this AdminRequestContract contract)
    {
        return new AdminModel
        {
            Email = contract.Email,
            Password = contract.Password, //Niet vergeten te hashen , voorlopig zo voor testing!!!!
            School = contract.School,
            Age = contract.Age
        };
    }

    public static AdminResponseContract AsContract(this AdminModel model)
    {
        return new AdminResponseContract
        {
            Id = model.Id,
            Email = model.Email,
            School = model.School,
            Age = model.Age
        };
    }
}
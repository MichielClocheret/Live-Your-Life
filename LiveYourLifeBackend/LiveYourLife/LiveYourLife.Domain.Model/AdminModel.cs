using System.ComponentModel;
namespace LiveYourLife.Domain.Model;

public class AdminModel
{
    public Guid Id { get; set; }
    public string Email { get; set; }

    public string Password { get; set; }

    public string School { get; set; }

    public int Age { get; set; }
}
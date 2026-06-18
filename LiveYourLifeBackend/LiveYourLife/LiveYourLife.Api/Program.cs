using System.Text.Json.Serialization;
using FluentValidation;
using LiveYourLife.Api;
using LiveYourLife.Api.Contracts.RequestContracts;
using LiveYourLife.Application.EventCards;
using LiveYourLife.Domain.Model;
using LiveYourLife.Domain.Services;
using LiveYourLife.Domain.Services.Interfaces;
using LiveYourLife.Persistence;
using LiveYourLife.Persistence.Entities;
using LiveYourLife.Persistence.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

//week 7 merge
var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("syntaxerrorsDB");
var versionServer = new MySqlServerVersion(ServerVersion.AutoDetect(connectionString));

builder.Services.AddDbContext<SyntaxerrorsContext>(options =>
{
    options
        .UseMySql(connectionString, versionServer, mySqlOptions => { })
        .EnableSensitiveDataLogging();
});

// Repositories
builder.Services.AddScoped<IAdminRepository, AdminRepository>();
builder.Services.AddScoped<ILobbyRepository, LobbyRepository>();
builder.Services.AddScoped<ITeamRepository, TeamRepository>();
builder.Services.AddScoped<IPlayerRepository, PlayerRepository>();
builder.Services.AddScoped<IEventCardRepository, EventCardRepository>();
builder.Services.AddScoped<ICalculationsheetRepository, CalculationsheetRepository>();
builder.Services.AddScoped<ICalculationsheetService, CalculationsheetService>();

// Services
builder.Services.AddScoped<IPlayerService, PlayerService>();
builder.Services.AddScoped<IEventCardService, EventCardService>();

builder.Services.AddScoped<IAdminService, AdminService>();
builder.Services.AddScoped<IlobbyService, LobbyService>();
builder.Services.AddScoped<ITeamService, TeamService>();
builder.Services.AddScoped<IPlayerRepository, PlayerRepository>();
builder.Services.AddScoped<ICharacterPlayerService, CharacterPlayerService>();
builder.Services.AddScoped<IPersonaRepository, PersonaRepository>();
builder.Services.AddScoped<ICharacterPlayerRepository, CharacterPlayerRepository>();
builder.Services.AddScoped<IDiceService, DiceService>();
builder.Services.AddScoped<IGameService, GameService>();
builder.Services.AddScoped<IEmailSenderService, EmailSenderService>();
builder.Services.AddSignalR(options =>
{
    options.ClientTimeoutInterval = Timeout.InfiniteTimeSpan;
    options.KeepAliveInterval = TimeSpan.FromSeconds(15);
});

// Authentication
builder.Services.AddHttpClient(
    "IdentityServer",
    client =>
    {
        client.BaseAddress = new Uri("https://localhost:5001/");
    }
);

builder
    .Services.AddAuthentication()
    .AddJwtBearer(
        "Bearer",
        options =>
        {
            options.Authority = "https://localhost:5001";
            options.TokenValidationParameters.ValidateAudience = false;
            options.RequireHttpsMetadata = false; // aleen voor development https later nodig
            options.MapInboundClaims = false; // Geen automapping van claims op properties met andere namen. We de draad niet verliezen.
        }
    );

// Authorization
builder.Services.AddHttpContextAccessor();
builder.Services.AddSingleton<IAuthorizationHandler, LiveYourLifeAuthHandler>();
builder.Services.AddSingleton<IAuthorizationHandler, LiveYourLifeDocentOrAdminAuthHandler>();

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy(
        "AdminOnly",
        policy =>
            policy
                .RequireAuthenticatedUser()
                .AddRequirements(new ClaimRoleRequirement("LiveYourLife.Api.All", "Admin"))
                .RequireRole("Admin")
    );

    options.AddPolicy(
        "DocentOnly",
        policy =>
            policy
                .RequireAuthenticatedUser()
                .AddRequirements(new ClaimRoleRequirement("LiveYourLife.Api.Read", "Docent"))
                .RequireRole("Docent")
    );

    options.AddPolicy("DocentOrAdmin", policy =>
    policy.RequireAuthenticatedUser()
          .AddRequirements(new DocentOrAdminRequirement(
              "LiveYourLife.Api.Read", "Docent",
              "LiveYourLife.Api.All", "Admin"
          )));
});

builder
    .Services.AddControllers()
    .AddJsonOptions(opt =>
    {
        opt.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    });

builder.Services.AddValidatorsFromAssemblyContaining<Program>();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

builder.Services.AddProblemDetails();

var app = builder.Build();

//app.UseHttpsRedirection();
app.UseRouting();
app.UseCors();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.MapHub<GameHub>("/gameHub");

app.Run();

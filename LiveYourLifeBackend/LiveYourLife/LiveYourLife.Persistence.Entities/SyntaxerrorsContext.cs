using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace LiveYourLife.Persistence.Entities;

public class SyntaxerrorsContext : DbContext
{
    public SyntaxerrorsContext()
    {
    }

    public SyntaxerrorsContext(DbContextOptions<SyntaxerrorsContext> options)
        : base(options)
    {
    }

    public DbSet<Calculationsheet> Calculationsheets { get; set; }

    public DbSet<Lobby> Lobbies { get; set; }

    public DbSet<Player> Players { get; set; }

    public DbSet<Team> Teams { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder
            .UseCollation("utf8mb4_0900_ai_ci")
            .HasCharSet("utf8mb4");

        modelBuilder.Entity<Calculationsheet>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PRIMARY");

            entity.ToTable("Calculationsheet");

            entity.HasIndex(e => e.PlayerId, "Id_idx");

            entity.Property(e => e.Id)
                .HasDefaultValueSql("'UUID()'")
                .HasColumnName("id");
            entity.Property(e => e.PlayerId).HasColumnName("player_id");
            entity.Property(e => e.F1BudgetBalance1Month)
                .HasPrecision(10, 2)
                .HasColumnName("F1_BudgetBalance1Month");
            entity.Property(e => e.F1FsParents)
                .HasPrecision(10, 2)
                .HasColumnName("F1_FS_Parents");
            entity.Property(e => e.F1Housingcost)
                .HasPrecision(10, 2)
                .HasColumnName("F1_Housingcost");
            entity.Property(e => e.F1InsAccident)
                .HasPrecision(10, 2)
                .HasColumnName("F1_INS_Accident");
            entity.Property(e => e.F1InsFamily)
                .HasPrecision(10, 2)
                .HasColumnName("F1_INS_Family");
            entity.Property(e => e.F1InsFire)
                .HasPrecision(10, 2)
                .HasColumnName("F1_INS_Fire");
            entity.Property(e => e.F1InsHospitalisation)
                .HasPrecision(10, 2)
                .HasColumnName("F1_INS_Hospitalisation");
            entity.Property(e => e.F1MonthlyNetSalary)
                .HasPrecision(10, 2)
                .HasColumnName("F1_Monthly_Net_Salary");
            entity.Property(e => e.F1OneTimePurchaseCost)
                .HasPrecision(10, 2)
                .HasColumnName("F1_OneTimePurchaseCost");
            entity.Property(e => e.F1OtherLivingExpenses)
                .HasPrecision(10, 2)
                .HasColumnName("F1_Other_Living_Expenses");
            entity.Property(e => e.F1StudentJobSave)
                .HasPrecision(10, 2)
                .HasColumnName("F1_StudentJob_Save");
            entity.Property(e => e.F1Subtotal)
                .HasPrecision(10, 2)
                .HasColumnName("F1_Subtotal");
            entity.Property(e => e.F1Total)
                .HasPrecision(10, 2)
                .HasColumnName("F1_TOTAL");
            entity.Property(e => e.F1Totalmonthlybalance)
                .HasPrecision(10, 2)
                .HasColumnName("F1_Totalmonthlybalance");
            entity.Property(e => e.F1TsCarInsurance)
                .HasPrecision(10, 2)
                .HasColumnName("F1_TS_CarInsurance");
            entity.Property(e => e.F1TsMonthlyCost)
                .HasPrecision(10, 2)
                .HasColumnName("F1_TS_MonthlyCost");
            entity.Property(e => e.F1TsPurchaseamount)
                .HasPrecision(10, 2)
                .HasColumnName("F1_TS_Purchaseamount");
            entity.Property(e => e.F2CurrentAccount)
                .HasPrecision(10, 2)
                .HasColumnName("F2_CurrentAccount");
            entity.Property(e => e.F2FsParents)
                .HasPrecision(10, 2)
                .HasColumnName("F2_FS_Parents");
            entity.Property(e => e.F2Housingcost)
                .HasPrecision(10, 2)
                .HasColumnName("F2_Housingcost");
            entity.Property(e => e.F2InsAccident)
                .HasPrecision(10, 2)
                .HasColumnName("F2_INS_Accident");
            entity.Property(e => e.F2InsFamily)
                .HasPrecision(10, 2)
                .HasColumnName("F2_INS_Family");
            entity.Property(e => e.F2InsFire)
                .HasPrecision(10, 2)
                .HasColumnName("F2_INS_Fire");
            entity.Property(e => e.F2InsHospitalisation)
                .HasPrecision(10, 2)
                .HasColumnName("F2_INS_Hospitalisation");
            entity.Property(e => e.F2InvestmentFund)
                .HasPrecision(10, 2)
                .HasColumnName("F2_InvestmentFund");
            entity.Property(e => e.F2MonthlySalary)
                .HasPrecision(10, 2)
                .HasColumnName("F2_Monthly_Salary");
            entity.Property(e => e.F2OneTimePurchaseCost)
                .HasPrecision(10, 2)
                .HasColumnName("F2_OneTimePurchaseCost");
            entity.Property(e => e.F2OtherLivingExpenses)
                .HasPrecision(10, 2)
                .HasColumnName("F2_Other_Living_Expenses");
            entity.Property(e => e.F2PartnerMonthlySalary)
                .HasPrecision(10, 2)
                .HasColumnName("F2_Partner_Monthly_Salary");
            entity.Property(e => e.F2SavingsAccount)
                .HasPrecision(10, 2)
                .HasColumnName("F2_SavingsAccount");
            entity.Property(e => e.F2Startbudget)
                .HasPrecision(10, 2)
                .HasColumnName("F2_Startbudget");
            entity.Property(e => e.F2Subtotal)
                .HasPrecision(10, 2)
                .HasColumnName("F2_Subtotal");
            entity.Property(e => e.F2TsCarinsurance)
                .HasPrecision(10, 2)
                .HasColumnName("F2_TS_Carinsurance");
            entity.Property(e => e.F2TsMonthlyCost)
                .HasPrecision(10, 2)
                .HasColumnName("F2_TS_MonthlyCost");
            entity.Property(e => e.F2TsPurchaseamount)
                .HasPrecision(10, 2)
                .HasColumnName("F2_TS_Purchaseamount");
            entity.Property(e => e.F3BudgetBalanceF2)
                .HasPrecision(10, 2)
                .HasColumnName("F3_BudgetBalance_F2");
            entity.Property(e => e.F3ImpactEc1)
                .HasPrecision(10, 2)
                .HasColumnName("F3_Impact_EC1");
            entity.Property(e => e.F3ImpactEc2)
                .HasPrecision(10, 2)
                .HasColumnName("F3_Impact_EC2");
            entity.Property(e => e.F3ImpactEc3)
                .HasPrecision(10, 2)
                .HasColumnName("F3_Impact_EC3");
            entity.Property(e => e.F3ImpactInflation)
                .HasPrecision(10, 2)
                .HasColumnName("F3_ImpactInflation");
            entity.Property(e => e.F3ReturnInvesting)
                .HasPrecision(10, 2)
                .HasColumnName("F3_ReturnInvesting");
            entity.Property(e => e.F3Returnsaving)
                .HasPrecision(10, 2)
                .HasColumnName("F3_Returnsaving");
            entity.Property(e => e.F3Subtotals)
                .HasPrecision(10, 2)
                .HasColumnName("F3_Subtotals");
            entity.Property(e => e.F3Total)
                .HasPrecision(10, 2)
                .HasColumnName("F3_TOTAL");
            entity.Property(e => e.F3Total4)
                .HasPrecision(10, 2)
                .HasColumnName("F3_Total4");
            entity.Property(e => e.Name).HasMaxLength(45);

            entity.HasOne(d => d.Player).WithMany(p => p.Calculationsheets)
                .HasForeignKey(d => d.PlayerId)
                .HasConstraintName("Id");
        });

        modelBuilder.Entity<Lobby>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PRIMARY");

            entity.HasIndex(e => e.GameCode, "GameCode_UNIQUE").IsUnique();

            entity.Property(e => e.EndTime).HasColumnType("datetime");
            entity.Property(e => e.GameCode).HasMaxLength(6);
            entity.Property(e => e.Gamephase).HasMaxLength(45);
            entity.Property(e => e.HostId).HasColumnName("Host_Id");
            entity.Property(e => e.SchoolCountry).HasMaxLength(45);
            entity.Property(e => e.SchoolName).HasMaxLength(45);
            entity.Property(e => e.StartTime).HasColumnType("datetime");
        });

        modelBuilder.Entity<Player>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PRIMARY");

            entity.HasIndex(e => e.TeamId, "fk_teams_id_players");

            entity.Property(e => e.Id).HasDefaultValueSql("'UUID()'");
            entity.Property(e => e.InvestorProfile).HasColumnName("Investor_Profile");
            entity.Property(e => e.Degree).HasMaxLength(45);
            entity.Property(e => e.DreamInfo)
                .HasMaxLength(255)
                .HasColumnName("Dream_Info");
            entity.Property(e => e.EmployeeBenefits)
                .HasMaxLength(255)
                .HasColumnName("Employee_Benefits");
            entity.Property(e => e.F1GrossMonthly)
                .HasPrecision(10)
                .HasColumnName("F1_Gross_Monthly");
            entity.Property(e => e.F1NetMonthly)
                .HasPrecision(10)
                .HasColumnName("F1_Net_Monthly");
            entity.Property(e => e.F2GrossMonthly)
                .HasPrecision(10)
                .HasColumnName("F2_Gross_Monthly");
            entity.Property(e => e.F2NetMonthly)
                .HasPrecision(10)
                .HasColumnName("F2_Net_Monthly");
            entity.Property(e => e.FamilyInfo)
                .HasMaxLength(255)
                .HasColumnName("Family_Info");
            entity.Property(e => e.EventCard1Name)
                .HasMaxLength(255)
                .HasColumnName("EventCard1_Name");
            entity.Property(e => e.EventCard1Impact)
                .HasPrecision(10, 2)
                .HasColumnName("EventCard1_Impact");
            entity.Property(e => e.EventCard2Name)
                .HasMaxLength(255)
                .HasColumnName("EventCard2_Name");
            entity.Property(e => e.EventCard2Impact)
                .HasPrecision(10, 2)
                .HasColumnName("EventCard2_Impact");
            entity.Property(e => e.EventCard3Name)
                .HasMaxLength(255)
                .HasColumnName("EventCard3_Name");
            entity.Property(e => e.EventCard3Impact)
                .HasPrecision(10, 2)
                .HasColumnName("EventCard3_Impact");
            entity.Property(e => e.Name).HasMaxLength(45);
            entity.Property(e => e.Interest1)
                .HasMaxLength(45)
                .HasColumnName("Interest_1");
            entity.Property(e => e.Interest2)
                .HasMaxLength(45)
                .HasColumnName("Interest_2");
            entity.Property(e => e.Job).HasMaxLength(45);
            entity.Property(e => e.NetPension)
                .HasPrecision(10)
                .HasColumnName("Net_Pension");
            entity.Property(e => e.NumberChildren).HasColumnName("Number_Children");
            entity.Property(e => e.Phase1Factor).HasColumnName("Phase_1_Factor");
            entity.Property(e => e.Phase2Factor).HasColumnName("Phase_2_Factor");
            entity.Property(e => e.SfEducationTraining).HasColumnName("SF_Education_Training");
            entity.Property(e => e.SfFamilyTime).HasColumnName("SF_FamilyTime");
            entity.Property(e => e.SfHealthyLiving).HasColumnName("SF_HealthyLiving");
            entity.Property(e => e.SfSocialLife).HasColumnName("SF_SocialLife");
            entity.Property(e => e.SfStudentjobSave).HasColumnName("SF_Studentjob_Save");
            entity.Property(e => e.SfStudentjobSpend).HasColumnName("SF_Studentjob_Spend");
            entity.Property(e => e.SfVolunteerwork).HasColumnName("SF_Volunteerwork");
            entity.Property(e => e.SupportParents)
                .HasMaxLength(255)
                .HasColumnName("Support_Parents");
            entity.Property(e => e.SupportPartnerParents)
                .HasPrecision(10)
                .HasColumnName("Support_Partner_Parents");
            entity.Property(e => e.TeamId).HasColumnName("team_id");
            entity.Property(e => e.WorkExperience).HasColumnName("Work_Experience");

            entity.HasOne(d => d.Team).WithMany(p => p.Players)
                .HasForeignKey(d => d.TeamId)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("fk_teams_id_players");
        });

        modelBuilder.Entity<Team>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PRIMARY");

            entity.HasIndex(e => e.LobbyId, "fk_lobby_id");

            entity.Property(e => e.Id).HasDefaultValueSql("'uuid()'");
            entity.Property(e => e.LobbyId).HasColumnName("lobby_id");
            entity.Property(e => e.Name).HasMaxLength(45);

            entity.HasOne(d => d.Lobby).WithMany(p => p.Teams)
                .HasForeignKey(d => d.LobbyId)
                .HasConstraintName("fk_lobby_id");
        });

    }
}

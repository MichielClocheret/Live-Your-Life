using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LiveYourLife.Persistence.Entities.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterDatabase()
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "Lobbies",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "char(36)", nullable: false, collation: "ascii_general_ci"),
                    Host_Id = table.Column<Guid>(type: "char(36)", nullable: false, collation: "ascii_general_ci"),
                    Gamephase = table.Column<string>(type: "varchar(45)", maxLength: 45, nullable: false, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    AgeGroup = table.Column<int>(type: "int", nullable: false),
                    SchoolName = table.Column<string>(type: "varchar(45)", maxLength: 45, nullable: false, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    SchoolCountry = table.Column<string>(type: "varchar(45)", maxLength: 45, nullable: false, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    StartTime = table.Column<DateTime>(type: "datetime", nullable: false),
                    EndTime = table.Column<DateTime>(type: "datetime", nullable: true),
                    ClosedEarly = table.Column<sbyte>(type: "tinyint", nullable: true),
                    GameCode = table.Column<string>(type: "varchar(6)", maxLength: 6, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PRIMARY", x => x.Id);
                })
                .Annotation("MySql:CharSet", "utf8mb4")
                .Annotation("Relational:Collation", "utf8mb4_0900_ai_ci");

            migrationBuilder.CreateTable(
                name: "Teams",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "char(36)", nullable: false, defaultValueSql: "'uuid()'", collation: "ascii_general_ci"),
                    lobby_id = table.Column<Guid>(type: "char(36)", nullable: false, collation: "ascii_general_ci"),
                    Name = table.Column<string>(type: "varchar(45)", maxLength: 45, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PRIMARY", x => x.Id);
                    table.ForeignKey(
                        name: "fk_lobby_id",
                        column: x => x.lobby_id,
                        principalTable: "Lobbies",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4")
                .Annotation("Relational:Collation", "utf8mb4_0900_ai_ci");

            migrationBuilder.CreateTable(
                name: "Players",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "char(36)", nullable: false, defaultValueSql: "'UUID()'", collation: "ascii_general_ci"),
                    Name = table.Column<string>(type: "varchar(45)", maxLength: 45, nullable: false, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    team_id = table.Column<Guid>(type: "char(36)", nullable: true, collation: "ascii_general_ci"),
                    Investor_Profile = table.Column<int>(type: "int", nullable: true),
                    Degree = table.Column<string>(type: "varchar(45)", maxLength: 45, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Interest_1 = table.Column<string>(type: "varchar(45)", maxLength: 45, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Interest_2 = table.Column<string>(type: "varchar(45)", maxLength: 45, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Family_Info = table.Column<string>(type: "varchar(255)", maxLength: 255, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Dream_Info = table.Column<string>(type: "varchar(255)", maxLength: 255, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Phase_1_Factor = table.Column<double>(type: "double", nullable: true),
                    Phase_2_Factor = table.Column<double>(type: "double", nullable: true),
                    Work_Experience = table.Column<int>(type: "int", nullable: true),
                    Job = table.Column<string>(type: "varchar(45)", maxLength: 45, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    F1_Gross_Monthly = table.Column<decimal>(type: "decimal(10)", precision: 10, nullable: true),
                    F1_Net_Monthly = table.Column<decimal>(type: "decimal(10)", precision: 10, nullable: true),
                    F2_Gross_Monthly = table.Column<decimal>(type: "decimal(10)", precision: 10, nullable: true),
                    F2_Net_Monthly = table.Column<decimal>(type: "decimal(10)", precision: 10, nullable: true),
                    Net_Pension = table.Column<decimal>(type: "decimal(10)", precision: 10, nullable: true),
                    Employee_Benefits = table.Column<string>(type: "varchar(255)", maxLength: 255, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Support_Parents = table.Column<string>(type: "varchar(255)", maxLength: 255, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    Number_Children = table.Column<int>(type: "int", nullable: true),
                    Support_Partner_Parents = table.Column<decimal>(type: "decimal(10)", precision: 10, nullable: true),
                    SF_Volunteerwork = table.Column<int>(type: "int", nullable: true),
                    SF_SocialLife = table.Column<int>(type: "int", nullable: true),
                    SF_FamilyTime = table.Column<int>(type: "int", nullable: true),
                    SF_Education_Training = table.Column<int>(type: "int", nullable: true),
                    SF_Studentjob_Spend = table.Column<int>(type: "int", nullable: true),
                    SF_Studentjob_Save = table.Column<int>(type: "int", nullable: true),
                    SF_HealthyLiving = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PRIMARY", x => x.Id);
                    table.ForeignKey(
                        name: "fk_teams_id_players",
                        column: x => x.team_id,
                        principalTable: "Teams",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4")
                .Annotation("Relational:Collation", "utf8mb4_0900_ai_ci");

            migrationBuilder.CreateTable(
                name: "Calculationsheet",
                columns: table => new
                {
                    id = table.Column<Guid>(type: "char(36)", nullable: false, defaultValueSql: "'UUID()'", collation: "ascii_general_ci"),
                    Name = table.Column<string>(type: "varchar(45)", maxLength: 45, nullable: true, collation: "utf8mb4_0900_ai_ci")
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    player_id = table.Column<Guid>(type: "char(36)", nullable: true, collation: "ascii_general_ci"),
                    F1_Monthly_Net_Salary = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_Housingcost = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_Other_Living_Expenses = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_TS_Purchaseamount = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_TS_MonthlyCost = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_TS_CarInsurance = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_INS_Fire = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_INS_Family = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_INS_Hospitalisation = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_INS_Accident = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_Totalmonthlybalance = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_BudgetBalance1Month = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_StudentJob_Save = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_FS_Parents = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_OneTimePurchaseCost = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_Subtotal = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F1_TOTAL = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_Partner_Monthly_Salary = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_Monthly_Salary = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_Housingcost = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_Other_Living_Expenses = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_TS_MonthlyCost = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_TS_Carinsurance = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_TS_Purchaseamount = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_INS_Fire = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_INS_Family = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_INS_Hospitalisation = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_INS_Accident = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_FS_Parents = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_Startbudget = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_OneTimePurchaseCost = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_Subtotal = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_CurrentAccount = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_SavingsAccount = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F2_InvestmentFund = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F3_Subtotals = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F3_BudgetBalance_F2 = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F3_Impact_EC1 = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F3_Impact_EC2 = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F3_Impact_EC3 = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F3_Total4 = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F3_Returnsaving = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F3_ReturnInvesting = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F3_ImpactInflation = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true),
                    F3_TOTAL = table.Column<decimal>(type: "decimal(10,2)", precision: 10, scale: 2, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PRIMARY", x => x.id);
                    table.ForeignKey(
                        name: "Id",
                        column: x => x.player_id,
                        principalTable: "Players",
                        principalColumn: "Id");
                })
                .Annotation("MySql:CharSet", "utf8mb4")
                .Annotation("Relational:Collation", "utf8mb4_0900_ai_ci");

            migrationBuilder.CreateIndex(
                name: "Id_idx",
                table: "Calculationsheet",
                column: "player_id");

            migrationBuilder.CreateIndex(
                name: "GameCode_UNIQUE",
                table: "Lobbies",
                column: "GameCode",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "fk_teams_id_players",
                table: "Players",
                column: "team_id");

            migrationBuilder.CreateIndex(
                name: "fk_lobby_id",
                table: "Teams",
                column: "lobby_id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Calculationsheet");

            migrationBuilder.DropTable(
                name: "Players");

            migrationBuilder.DropTable(
                name: "Teams");

            migrationBuilder.DropTable(
                name: "Lobbies");
        }
    }
}

using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LiveYourLife.Persistence.Entities.Migrations
{
    /// <inheritdoc />
    public partial class AddEventCardNamesToPlayers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "EventCard1_Name",
                table: "Players",
                type: "varchar(255)",
                maxLength: 255,
                nullable: true,
                collation: "utf8mb4_0900_ai_ci")
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<decimal>(
                name: "EventCard1_Impact",
                table: "Players",
                type: "decimal(10,2)",
                precision: 10,
                scale: 2,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "EventCard2_Name",
                table: "Players",
                type: "varchar(255)",
                maxLength: 255,
                nullable: true,
                collation: "utf8mb4_0900_ai_ci")
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<decimal>(
                name: "EventCard2_Impact",
                table: "Players",
                type: "decimal(10,2)",
                precision: 10,
                scale: 2,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "EventCard3_Name",
                table: "Players",
                type: "varchar(255)",
                maxLength: 255,
                nullable: true,
                collation: "utf8mb4_0900_ai_ci")
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.AddColumn<decimal>(
                name: "EventCard3_Impact",
                table: "Players",
                type: "decimal(10,2)",
                precision: 10,
                scale: 2,
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "EventCard1_Name",
                table: "Players");

            migrationBuilder.DropColumn(
                name: "EventCard1_Impact",
                table: "Players");

            migrationBuilder.DropColumn(
                name: "EventCard2_Name",
                table: "Players");

            migrationBuilder.DropColumn(
                name: "EventCard2_Impact",
                table: "Players");

            migrationBuilder.DropColumn(
                name: "EventCard3_Name",
                table: "Players");

            migrationBuilder.DropColumn(
                name: "EventCard3_Impact",
                table: "Players");
        }
    }
}

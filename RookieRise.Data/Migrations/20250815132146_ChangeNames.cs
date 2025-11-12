using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RookieRise.Data.Migrations
{
    /// <inheritdoc />
    public partial class ChangeNames : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ExpiryTime",
                table: "Otps");

            migrationBuilder.DropColumn(
                name: "IsVerified",
                table: "Campanies");

            migrationBuilder.RenameColumn(
                name: "Code",
                table: "Otps",
                newName: "OTP");

            migrationBuilder.RenameColumn(
                name: "OTP",
                table: "Campanies",
                newName: "Password");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "OTP",
                table: "Otps",
                newName: "Code");

            migrationBuilder.RenameColumn(
                name: "Password",
                table: "Campanies",
                newName: "OTP");

            migrationBuilder.AddColumn<DateTime>(
                name: "ExpiryTime",
                table: "Otps",
                type: "datetime2",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.AddColumn<bool>(
                name: "IsVerified",
                table: "Campanies",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }
    }
}

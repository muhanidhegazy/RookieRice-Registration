using FluentAssertions.Common;
using MailKit;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Org.BouncyCastle.Pqc.Crypto.Lms;
using RookieRise.Data.Context;
using RookieRise.Repository.AdminRepository;
using RookieRise.Repository.CampanyRepository;
using RookieRise.Repository.OTPRepository;
using RookieRise.Service.AdminService;
using RookieRise.Service.CampanyServices;
using RookieRise.Service.Mail;
using RookieRise.Service.Settings;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<RookieRiseDbContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));

});

//builder.Services.AddDbContext<RookieRiseDbContext>(options =>
//    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.Configure<MailSettings>(builder.Configuration.GetSection("MailSettings"));
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
    });
});



// Add services to the container.
builder.Services.AddTransient<IMailingService, RookieRise.Service.Mail.MailService>();
builder.Services.AddScoped<ICampanyService, CampanyService>();

builder.Services.AddScoped<ICampanyRepository, CampanyRepository>();
builder.Services.AddScoped<IOTPRepository, OTPRepository>();
builder.Services.AddScoped<IAdminRepository, AdminRepository>();
builder.Services.AddScoped<IAdminService, AdminService>();


builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors();

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();

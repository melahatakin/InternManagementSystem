using InternSystem.Business.Services;
using InternSystem.Core.Interfaces;
using InternSystem.DataAccess.Context;
using InternSystem.DataAccess.Repositories;
using InternSystem.DataAccess.UnitOfWorks;
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// 1. Veritabaný Baðlantýsý Ýþlemi için gerekli olan kýsým => (Connection String)
builder.Services.AddDbContext<InternDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. Repository Tanýmlarý iþlemiiçin gerekli olan kýsým => (Dependency Injection)
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));

// 3. Servis Tanýmlarý
builder.Services.AddScoped<IInternService, InternService>();
builder.Services.AddScoped<ITimesheetService, TimesheetService>(); // Puantaj 
builder.Services.AddScoped<IReportService, ReportService>();       // Excel Raporu
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<ILeaveService, LeaveService>();

// 4. JSON Sonsuz Döngü Hatasý için gerekli kod unutma !
builder.Services.AddControllers().AddJsonOptions(x =>
    x.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles);

// 5. CORS Ayarý ==>  Frontun Backende eriþmesi için
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        builder =>
        {
            builder.AllowAnyOrigin()
                   .AllowAnyMethod()
                   .AllowAnyHeader();
        });
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

//CORS aktifleþtirme:
app.UseCors("AllowAll");

app.UseAuthorization();

app.MapControllers();

app.Run();
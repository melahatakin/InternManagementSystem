using InternSystem.Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace InternSystem.DataAccess.Context
{
    public class InternDbContext : DbContext
    {
        public InternDbContext(DbContextOptions<InternDbContext> options) : base(options) { }

        public DbSet<Intern> Interns { get; set; }
        public DbSet<User> Users { get; set; }

        public DbSet<Timesheet> Timesheets { get; set; }
        public DbSet<TimesheetDay> TimesheetDays { get; set; }
        public DbSet<LeaveRequest> LeaveRequests { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Timesheet>()
                .HasMany(t => t.Days)
                .WithOne(d => d.Timesheet)
                .HasForeignKey(d => d.TimesheetId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Intern>()
                .HasMany(i => i.Timesheets)
                .WithOne(t => t.Intern)
                .HasForeignKey(t => t.InternId);

            base.OnModelCreating(modelBuilder);
        }
    }
}
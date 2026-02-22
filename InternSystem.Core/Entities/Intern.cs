using System.Collections.Generic;

namespace InternSystem.Core.Entities
{
    public class Intern : BaseEntity
    {
        public string FullName { get; set; }
        public string TCNo { get; set; }
        public string Email { get; set; }

        public string? ResidenceAddress { get; set; }
        public string? PhoneNumber { get; set; }

        public string SchoolName { get; set; }
        public string Department { get; set; }
        public string? InternshipType { get; set; }
        public string? InternshipDays { get; set; }

        public string? CompanyCode { get; set; }
        public string? InternDepartment { get; set; }
        public string? Workstation { get; set; }

        //Hata alındı: Sonrası için ekleme yapılabilir.
        public string? Supervisor { get; set; }

        public string? SchoolMentorName { get; set; }
        public string? EmergencyContactName { get; set; }
        public string? EmergencyContactPhone { get; set; }

        public int? UserId { get; set; }
        public User User { get; set; }
        public bool IsFromCloudoffix { get; set; }

        public ICollection<Timesheet> Timesheets { get; set; }
    }
}
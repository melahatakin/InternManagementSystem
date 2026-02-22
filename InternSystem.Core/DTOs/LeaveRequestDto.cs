using System;

namespace InternSystem.Core.DTOs
{
    public class LeaveRequestDto
    {
        public int Id { get; set; }
        public int InternId { get; set; }
        public string LeaveType { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string Reason { get; set; }
        public string ApproverName { get; set; }
        public double TotalDays { get; set; }
        public double TotalHours { get; set; }
        public string? Status { get; set; }
        public InternDto? Intern { get; set; }
    }
}
namespace InternSystem.Core.Entities
{
    public class LeaveRequest : BaseEntity
    {
        public int InternId { get; set; }
        public Intern Intern { get; set; }

        public string LeaveType { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string Reason { get; set; }
        public string ApproverName { get; set; }
        public double TotalDays { get; set; }
        public double TotalHours { get; set; }
        public string Status { get; set; } = "SorumluOnayiBekliyor";
        public string? RevisionNote { get; set; }
    }
}
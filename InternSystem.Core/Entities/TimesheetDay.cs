using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace InternSystem.Core.Entities
{
    public class TimesheetDay : BaseEntity
    {
        public int TimesheetId { get; set; }

        [ForeignKey("TimesheetId")]
        public Timesheet Timesheet { get; set; }

        public DateTime Date { get; set; }
        public bool IsPresent { get; set; }
        public string? Description { get; set; }
        public decimal CalculatedDayScore { get; set; }
        public bool HasMealSupport { get; set; }
    }
}
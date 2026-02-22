using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace InternSystem.Core.Entities
{
    public class Timesheet : BaseEntity
    {
        public int InternId { get; set; }

        [ForeignKey("InternId")]
        public Intern Intern { get; set; }

        public int PeriodMonth { get; set; }
        public int PeriodYear { get; set; } 

        public ICollection<TimesheetDay> Days { get; set; } = new List<TimesheetDay>();
    }
}
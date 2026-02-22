using System;

namespace InternSystem.Core.DTOs
{
    public class TimesheetDto
    {
        public int InternId { get; set; }
        public DateTime Date { get; set; }
        public bool IsPresent { get; set; }
        public string? Description { get; set; }

        //Puan Bilgisi Frontdan almak için
        public double CustomScore { get; set; }
    }
}
using InternSystem.Core.DTOs;
using InternSystem.Core.Entities;

namespace InternSystem.Core.Interfaces
{
    public interface ITimesheetService
    {
        Task<List<Timesheet>> GetTimesheetsByInternIdAsync(int internId);
        Task CreateTimesheetAsync(TimesheetDto timesheetDto);
    }
}
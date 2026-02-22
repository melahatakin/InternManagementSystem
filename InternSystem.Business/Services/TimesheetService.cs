using InternSystem.Core.DTOs;
using InternSystem.Core.Entities;
using InternSystem.Core.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace InternSystem.Business.Services
{
    public class TimesheetService : ITimesheetService
    {
        private readonly IUnitOfWork _unitOfWork;

        public TimesheetService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<List<Timesheet>> GetTimesheetsByInternIdAsync(int internId)
        {
            return await _unitOfWork.Repository<Timesheet>()
                .GetAll()
                .Include(x => x.Days)
                .Where(x => x.InternId == internId)
                .ToListAsync();
        }

        public async Task CreateTimesheetAsync(TimesheetDto dto)
        {
            int month = dto.Date.Month;
            int year = dto.Date.Year;

            // 1. AY KAYDINI BULMA VEYA OLUŞTURMa
            var existingTimesheet = await _unitOfWork.Repository<Timesheet>()
                .GetAll()
                .Include(t => t.Days)
                .FirstOrDefaultAsync(t => t.InternId == dto.InternId &&
                                          t.PeriodMonth == month &&
                                          t.PeriodYear == year);

            if (existingTimesheet == null)
            {
                existingTimesheet = new Timesheet
                {
                    InternId = dto.InternId,
                    PeriodMonth = month,
                    PeriodYear = year,
                    Days = new List<TimesheetDay>()
                };
                await _unitOfWork.Repository<Timesheet>().AddAsync(existingTimesheet);
                await _unitOfWork.CommitAsync();
            }

            // 2. GÜN KAYıt Kontrol
            var existingDay = await _unitOfWork.Repository<TimesheetDay>()
                .GetAll()
                .FirstOrDefaultAsync(d => d.TimesheetId == existingTimesheet.Id && d.Date.Date == dto.Date.Date);

            // Puan Belirleme: Frontdan gelen puanı decimal'a çevirme işlemi
            decimal scoreToSave = (decimal)dto.CustomScore;

            if (existingDay != null)
            {
                // GÜNCELLEME
                existingDay.IsPresent = dto.IsPresent;
                existingDay.Description = dto.Description;
                existingDay.CalculatedDayScore = scoreToSave; // Puanı güncelle
                existingDay.HasMealSupport = dto.IsPresent;

                _unitOfWork.Repository<TimesheetDay>().Update(existingDay);
            }
            else
            {
                var day = new TimesheetDay
                {
                    TimesheetId = existingTimesheet.Id,
                    Date = dto.Date,
                    IsPresent = dto.IsPresent,
                    Description = dto.Description,
                    CalculatedDayScore = scoreToSave,
                    HasMealSupport = dto.IsPresent
                };
                await _unitOfWork.Repository<TimesheetDay>().AddAsync(day);
            }

            await _unitOfWork.CommitAsync();
        }
    }
}
using InternSystem.Core.DTOs;
using InternSystem.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace InternSystem.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TimesheetController : ControllerBase
    {
        private readonly ITimesheetService _timesheetService;

        public TimesheetController(ITimesheetService timesheetService)
        {
            _timesheetService = timesheetService;
        }

        [HttpGet("intern/{internId}")]
        public async Task<IActionResult> GetByInternId(int internId)
        {
            var result = await _timesheetService.GetTimesheetsByInternIdAsync(internId);
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] TimesheetDto dto)
        {
            await _timesheetService.CreateTimesheetAsync(dto);
            return Ok(new { message = "Kayıt başarılı." });
        }
    }
}
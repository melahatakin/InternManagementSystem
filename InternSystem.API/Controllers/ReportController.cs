using InternSystem.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace InternSystem.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReportController : ControllerBase
    {
        private readonly IReportService _reportService;

        public ReportController(IReportService reportService)
        {
            _reportService = reportService;
        }

        [HttpGet("export-interns")]
        public async Task<IActionResult> ExportInterns()
        {
            var fileContent = await _reportService.ExportInternsToExcel();
            return File(fileContent, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "StajyerListesi.xlsx");
        }

        [HttpGet("export-timesheets/{periodMonth}/{periodYear}")]
        public async Task<IActionResult> ExportTimesheets(int periodMonth, int periodYear)
        {
            var fileContent = await _reportService.ExportTimesheetsToExcel(periodMonth, periodYear);
            return File(fileContent, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", $"Puantaj_{periodMonth}_{periodYear}.xlsx");
        }

        [HttpGet("export-leaves")]
        public async Task<IActionResult> ExportLeaves()
        {
            var fileContent = await _reportService.ExportLeavesToExcel();
            return File(fileContent, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "IzinRaporu.xlsx");
        }
    }
}
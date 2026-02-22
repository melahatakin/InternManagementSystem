using InternSystem.Business.Services; // UpdateStatusDto için gerekebilir
using InternSystem.Core.DTOs;
using InternSystem.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System;

namespace InternSystem.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LeaveController : ControllerBase
    {
        private readonly ILeaveService _leaveService;

        public LeaveController(ILeaveService leaveService)
        {
            _leaveService = leaveService;
        }

        // İzin Ekleme
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] LeaveRequestDto dto)
        {
            try
            {
                if (dto == null) return BadRequest("Veri boş geldi.");

                await _leaveService.CreateLeaveRequest(dto);
                return Ok(new { message = "İzin talebi oluşturuldu." });
            }
            catch (Exception ex)
            {
                var errorMessage = ex.InnerException != null ? ex.InnerException.Message : ex.Message;

                return BadRequest(new { message = "KAYIT HATASI: " + errorMessage });
            }
        }

        // İzinleri Listeleme
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var leaves = await _leaveService.GetAllLeavesAsync();
            return Ok(leaves);
        }

        // Durum Güncelleme
        [HttpPost("update-status")]
        public async Task<IActionResult> UpdateStatus([FromBody] UpdateStatusDto dto)
        {
            try
            {
                await _leaveService.UpdateLeaveStatusAsync(dto.Id, dto.Action, dto.Note);
                return Ok(new { message = "Durum güncellendi." });
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

    }
    public class UpdateStatusDto
    {
        public int Id { get; set; }
        public string Action { get; set; }
        public string? Note { get; set; }
    }
}
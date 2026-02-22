using InternSystem.Core.DTOs;
using InternSystem.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace InternSystem.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InternController : ControllerBase
    {
        private readonly IInternService _internService;

        public InternController(IInternService internService)
        {
            _internService = internService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var interns = await _internService.GetAllInternsAsync();
            return Ok(interns);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var intern = await _internService.GetInternByIdAsync(id);
            if (intern == null) return NotFound("Stajyer bulunamadı.");
            return Ok(intern);
        }

        [HttpPost]
        public async Task<IActionResult> Create(InternDto internDto)
        {
            await _internService.CreateInternAsync(internDto);
            return Ok(new { message = "Stajyer başarıyla oluşturuldu." });
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _internService.DeleteInternAsync(id);
            return NoContent();
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] InternDto internDto)
        {
            if (internDto == null)
            {
                return BadRequest("Veri gönderilmedi.");
            }

            try
            {
                await _internService.UpdateInternAsync(id, internDto);
                return Ok(new { message = "Güncelleme başarılı." });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"GÜNCELLEME HATASI: {ex.Message}");
                return BadRequest(new { message = ex.Message });
            }
        }
    }
}
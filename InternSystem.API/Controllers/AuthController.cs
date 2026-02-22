using InternSystem.Core.DTOs;
using InternSystem.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace InternSystem.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(UserRegisterDto userRegisterDto)
        {
            if (await _authService.UserExists(userRegisterDto.Username))
            {
                return BadRequest("Bu kullanıcı adı zaten alınmış.");
            }

            var registerResult = await _authService.Register(userRegisterDto);
            return StatusCode(201, "Kullanıcı başarıyla oluşturuldu.");
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(UserLoginDto userLoginDto)
        {
            var token = await _authService.Login(userLoginDto);

            if (token == null)
            {
                return Unauthorized("Kullanıcı adı veya şifre hatalı.");
            }

            return Ok(new { token = token });
        }
    }
}
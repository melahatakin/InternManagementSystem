using System.ComponentModel.DataAnnotations;

namespace InternSystem.Core.DTOs
{
    public class UserRegisterDto
    {
        [Required]
        public string Username { get; set; }

        [Required]
        public string Password { get; set; }

    }
}
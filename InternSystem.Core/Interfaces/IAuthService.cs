using InternSystem.Core.DTOs;
using InternSystem.Core.Entities;
using System.Threading.Tasks;

namespace InternSystem.Core.Interfaces
{
    public interface IAuthService
    {
        Task<User> Register(UserRegisterDto userRegisterDto);
        Task<User> Login(UserLoginDto userLoginDto);
        Task<bool> UserExists(string username);
    }
}
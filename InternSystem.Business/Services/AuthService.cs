using InternSystem.Core.DTOs;
using InternSystem.Core.Entities;
using InternSystem.Core.Interfaces;
using Microsoft.EntityFrameworkCore;
using System;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;

namespace InternSystem.Business.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUnitOfWork _unitOfWork;

        public AuthService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task<User> Login(UserLoginDto userLoginDto)
        {
            var user = await _unitOfWork.Repository<User>()
                .GetAll()
                .FirstOrDefaultAsync(u => u.Username == userLoginDto.Username);

            if (user == null) return null;

            if (!VerifyPasswordHash(userLoginDto.Password, user.PasswordHash, user.PasswordSalt))
                return null;

            return user;
        }

        public async Task<User> Register(UserRegisterDto userRegisterDto)
        {
            CreatePasswordHash(userRegisterDto.Password, out string passwordHash, out string passwordSalt);

            var user = new User
            {
                Username = userRegisterDto.Username,
                Role = "Intern",
                PasswordHash = passwordHash,
                PasswordSalt = passwordSalt
            };

            await _unitOfWork.Repository<User>().AddAsync(user);
            await _unitOfWork.CommitAsync();

            return user;
        }

        public async Task<bool> UserExists(string username)
        {
            return await _unitOfWork.Repository<User>()
                .GetAll()
                .AnyAsync(x => x.Username == username);
        }

        private void CreatePasswordHash(string password, out string passwordHash, out string passwordSalt)
        {
            using (var hmac = new HMACSHA512())
            {
                passwordSalt = Convert.ToBase64String(hmac.Key); 
                passwordHash = Convert.ToBase64String(hmac.ComputeHash(Encoding.UTF8.GetBytes(password)));
            }
        }

        private bool VerifyPasswordHash(string password, string storedHash, string storedSalt)
        {
            using (var hmac = new HMACSHA512(Convert.FromBase64String(storedSalt)))
            {
                var computedHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(password));
                return Convert.ToBase64String(computedHash) == storedHash;
            }
        }
    }
}
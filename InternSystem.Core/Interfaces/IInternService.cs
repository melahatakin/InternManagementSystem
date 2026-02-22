using InternSystem.Core.DTOs;
using InternSystem.Core.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace InternSystem.Core.Interfaces
{
    public interface IInternService
    {
        Task CreateInternAsync(InternDto internDto);
        Task<List<Intern>> GetAllInternsAsync();
        Task<Intern> GetInternByIdAsync(int id);
        Task DeleteInternAsync(int id);
        Task UpdateInternAsync(int id, InternDto internDto);
    }
}
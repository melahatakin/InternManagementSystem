using InternSystem.Core.DTOs;
using InternSystem.Core.Entities;
using System.Threading.Tasks;

namespace InternSystem.Core.Interfaces
{
    public interface ILeaveService
    {
        Task CreateLeaveRequest(LeaveRequestDto leaveRequestDto);
        Task UpdateLeaveStatusAsync(int id, string action, string? note);
        Task<IEnumerable<LeaveRequest>> GetAllLeavesAsync(); // Bunu ekle
    }
}
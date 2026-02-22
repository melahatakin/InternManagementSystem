using InternSystem.Core.DTOs;
using InternSystem.Core.Entities;
using InternSystem.Core.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;

namespace InternSystem.Business.Services
{
    public class LeaveService : ILeaveService
    {
        private readonly IUnitOfWork _unitOfWork;

        public LeaveService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        public async Task CreateLeaveRequest(LeaveRequestDto dto)
        {
            var leaveRequest = new LeaveRequest
            {
                InternId = dto.InternId,
                StartDate = dto.StartDate,
                EndDate = dto.EndDate,
                LeaveType = dto.LeaveType,
                Reason = dto.Reason,
                ApproverName = dto.ApproverName,
                TotalDays = dto.TotalDays,
                TotalHours = dto.TotalHours,
                Status = "SorumluOnayiBekliyor"
            };

            await _unitOfWork.Repository<LeaveRequest>().AddAsync(leaveRequest);
            await _unitOfWork.CommitAsync();
        }
        public async Task UpdateLeaveStatusAsync(int id, string action, string? note)
        {
            var leave = await _unitOfWork.Repository<LeaveRequest>().GetByIdAsync(id);
            if (leave == null) throw new Exception("İzin talebi bulunamadı.");

            if (action == "Approve")
            {
                if (leave.Status == "SorumluOnayiBekliyor")
                {
                    leave.Status = "IKOnayiBekliyor";
                }
                else if (leave.Status == "IKOnayiBekliyor")
                {
                    leave.Status = "Onaylandi";
                }
            }
            else if (action == "Reject")
            {
                leave.Status = "Reddedildi";
                leave.RevisionNote = note;
            }
            else if (action == "Revise")
            {
                leave.Status = "RevizeIstendi";
                leave.RevisionNote = note;
            }

            _unitOfWork.Repository<LeaveRequest>().Update(leave);
            await _unitOfWork.CommitAsync();
        }
        public async Task<IEnumerable<LeaveRequest>> GetAllLeavesAsync()
        {
            return await _unitOfWork.Repository<LeaveRequest>()
                .GetAll()
                .Include(x => x.Intern)
                .ToListAsync();
        }
    }
}
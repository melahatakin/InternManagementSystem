using InternSystem.Core.DTOs;
using InternSystem.Core.Entities;
using InternSystem.Core.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace InternSystem.Business.Services
{
    public class InternService : IInternService
    {
        private readonly IUnitOfWork _unitOfWork;

        public InternService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }
        public async Task CreateInternAsync(InternDto dto)
        {
            var newIntern = new Intern
            {
                // 1. Kişisel Bilgiler
                FullName = dto.FullName,
                TCNo = dto.TCNo,
                Email = dto.Email,
                ResidenceAddress = dto.ResidenceAddress,
                PhoneNumber = dto.PhoneNumber,

                // 2. Okul ve Bölüm
                SchoolName = dto.SchoolName,
                Department = dto.Department,

                // 3. Şirket ve Staj Detayları
                CompanyCode = dto.CompanyCode,
                InternDepartment = dto.InternDepartment,
                Workstation = dto.Workstation,
                InternshipType = dto.InternshipType,
                InternshipDays = dto.InternshipDays,

                // 4. Sorumlu ve İletişim
                Supervisor = dto.Supervisor,
                SchoolMentorName = dto.SchoolMentorName,
                EmergencyContactName = dto.EmergencyContactName,
                EmergencyContactPhone = dto.EmergencyContactPhone,

                // 5. Sistem Alanları
                IsFromCloudoffix = false,
                UserId = dto.UserId       
            };

            await _unitOfWork.Repository<Intern>().AddAsync(newIntern);
            await _unitOfWork.CommitAsync();
        }

        public async Task UpdateInternAsync(int id, InternDto dto)
        {
            var existingIntern = await _unitOfWork.Repository<Intern>().GetByIdAsync(id);
            if (existingIntern == null) throw new Exception("Stajyer bulunamadı");

            existingIntern.FullName = dto.FullName;
            existingIntern.TCNo = dto.TCNo;
            existingIntern.Email = dto.Email;
            existingIntern.ResidenceAddress = dto.ResidenceAddress;
            existingIntern.PhoneNumber = dto.PhoneNumber;

            existingIntern.SchoolName = dto.SchoolName;
            existingIntern.Department = dto.Department;

            existingIntern.CompanyCode = dto.CompanyCode;
            existingIntern.InternDepartment = dto.InternDepartment;
            existingIntern.Workstation = dto.Workstation;
            existingIntern.InternshipType = dto.InternshipType;
            existingIntern.InternshipDays = dto.InternshipDays;

            existingIntern.Supervisor = dto.Supervisor;
            existingIntern.SchoolMentorName = dto.SchoolMentorName;
            existingIntern.EmergencyContactName = dto.EmergencyContactName;
            existingIntern.EmergencyContactPhone = dto.EmergencyContactPhone;

            _unitOfWork.Repository<Intern>().Update(existingIntern);
            await _unitOfWork.CommitAsync();
        }

        public async Task<List<Intern>> GetAllInternsAsync()
        {
            return await _unitOfWork.Repository<Intern>().GetAll().ToListAsync();
        }

        public async Task<Intern> GetInternByIdAsync(int id)
        {
            return await _unitOfWork.Repository<Intern>().GetByIdAsync(id);
        }
        public async Task DeleteInternAsync(int id)
        {
            var intern = await _unitOfWork.Repository<Intern>().GetByIdAsync(id);
            if (intern != null)
            {
                _unitOfWork.Repository<Intern>().Delete(intern);
                await _unitOfWork.CommitAsync();
            }
        }
    }
}
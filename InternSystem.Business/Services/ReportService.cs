using InternSystem.Core.Entities;
using InternSystem.Core.Interfaces;
using Microsoft.EntityFrameworkCore;
using OfficeOpenXml;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace InternSystem.Business.Services
{
    public class ReportService : IReportService
    {
        private readonly IUnitOfWork _unitOfWork;

        public ReportService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;

            // EPPlus 8 lisans ayarı için geçerli
            ExcelPackage.License.SetNonCommercialPersonal("Melo");
        }

        // 1. Stajyer Listesi Raporu
        public async Task<byte[]> ExportInternsToExcel()
        {
            var interns = await _unitOfWork.Repository<Intern>().GetAll().ToListAsync();

            using (var package = new ExcelPackage())
            {
                var worksheet = package.Workbook.Worksheets.Add("Stajyerler");

                // Başlıklar
                worksheet.Cells[1, 1].Value = "Ad Soyad";
                worksheet.Cells[1, 2].Value = "TC No";
                worksheet.Cells[1, 3].Value = "Okul";
                worksheet.Cells[1, 4].Value = "Departman";
                worksheet.Cells[1, 5].Value = "Telefon";

                // Veriler
                for (int i = 0; i < interns.Count; i++)
                {
                    worksheet.Cells[i + 2, 1].Value = interns[i].FullName;
                    worksheet.Cells[i + 2, 2].Value = interns[i].TCNo;
                    worksheet.Cells[i + 2, 3].Value = interns[i].SchoolName;
                    worksheet.Cells[i + 2, 4].Value = interns[i].InternDepartment;
                    worksheet.Cells[i + 2, 5].Value = interns[i].PhoneNumber;
                }

                // Sütunları otomatik genişletmak için gerekli olan
                worksheet.Cells.AutoFitColumns();

                return package.GetAsByteArray();
            }
        }

        // 2. Puantaj Raporu
        public async Task<byte[]> ExportTimesheetsToExcel(int month, int year)
        {
            var timesheets = await _unitOfWork.Repository<Timesheet>()
                .GetAll()
                .Include(t => t.Intern) 
                .Include(t => t.Days)
                .Where(t => t.PeriodMonth == month && t.PeriodYear == year)
                .ToListAsync();

            using (var package = new ExcelPackage())
            {
                var worksheet = package.Workbook.Worksheets.Add($"Puantaj_{month}_{year}");

                // İstenen Sütun Başlıkları
                worksheet.Cells[1, 1].Value = "TC Kimlik No";
                worksheet.Cells[1, 2].Value = "İşyeri (Şirket Kodu)";
                worksheet.Cells[1, 3].Value = "Departman";
                worksheet.Cells[1, 4].Value = "Ad Soyad";
                worksheet.Cells[1, 5].Value = "Yemek Yardımı (Gün Sayısı)";
                worksheet.Cells[1, 6].Value = "Toplam Geldiği Gün (Puan)";

                int row = 2;
                foreach (var ts in timesheets)
                {
                    // HESAPLAMA MANTIĞI: 1. Toplam Puan: Günlerin CalculatedDayScore değerlerini topluyoruz (Tam=1, Yarım=0.5)
                    // double ekleyerek tür uyuşmazlığını çözüyoruz
                    double totalScore = (double)ts.Days.Sum(d => d.CalculatedDayScore);

                    // 2. Yemek Yardımı: HasMealSupport değeri true olan günleri sayma işlemi
                    int mealCount = ts.Days.Count(d => d.HasMealSupport);

                    // Satırlara Yazdırma
                    worksheet.Cells[row, 1].Value = ts.Intern?.TCNo;
                    worksheet.Cells[row, 2].Value = "MEDAŞ A.Ş"; //Değişecek ismi varsa sonra bakılır :)
                    worksheet.Cells[row, 3].Value = ts.Intern?.InternDepartment;
                    worksheet.Cells[row, 4].Value = ts.Intern?.FullName;
                    worksheet.Cells[row, 5].Value = mealCount;  // Otomatik hesaplanan yemek sayısı
                    worksheet.Cells[row, 6].Value = totalScore; // Otomatik hesaplanan toplam gün

                    row++;
                }

                // Sütunları otomatik genişletme işlemi
                worksheet.Cells.AutoFitColumns();

                return package.GetAsByteArray();
            }
        }

        // 3. İzin Raporu
        public async Task<byte[]> ExportLeavesToExcel()
        {
            var leaves = await _unitOfWork.Repository<LeaveRequest>()
                .GetAll().ToListAsync();

            using (var package = new ExcelPackage())
            {
                var worksheet = package.Workbook.Worksheets.Add("İzin Raporu");

                // Başlıklar
                worksheet.Cells[1, 1].Value = "Stajyer ID";
                worksheet.Cells[1, 2].Value = "Başlangıç Tarihi";
                worksheet.Cells[1, 3].Value = "Bitiş Tarihi";
                worksheet.Cells[1, 4].Value = "İzin Türü";
                worksheet.Cells[1, 5].Value = "Durum";

                int row = 2;
                foreach (var leave in leaves)
                {
                    worksheet.Cells[row, 1].Value = leave.InternId;
                    worksheet.Cells[row, 2].Value = leave.StartDate.ToShortDateString();
                    worksheet.Cells[row, 3].Value = leave.EndDate.ToShortDateString();
                    worksheet.Cells[row, 4].Value = leave.LeaveType;
                    worksheet.Cells[row, 5].Value = leave.Status;
                    row++;
                }

                worksheet.Cells.AutoFitColumns();

                return package.GetAsByteArray();
            }
        }
    }
}
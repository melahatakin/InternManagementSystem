using System.Threading.Tasks;

namespace InternSystem.Core.Interfaces
{
    public interface IReportService
    {
        // 1. Stajyer Listesi Excel Raporu
        Task<byte[]> ExportInternsToExcel();

        // 2. Puantaj Raporu
        Task<byte[]> ExportTimesheetsToExcel(int month, int year);

        // 3. İzin Raporu
        Task<byte[]> ExportLeavesToExcel();
    }
}
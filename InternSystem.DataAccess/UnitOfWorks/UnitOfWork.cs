using InternSystem.Core.Entities;
using InternSystem.Core.Interfaces;
using InternSystem.DataAccess.Context;
using InternSystem.DataAccess.Repositories;
using System.Threading.Tasks;

namespace InternSystem.DataAccess.UnitOfWorks
{
    public class UnitOfWork : IUnitOfWork
    {
        private readonly InternDbContext _context;

        public UnitOfWork(InternDbContext context)
        {
            _context = context;
        }

        public async Task<int> CommitAsync()
        {
            return await _context.SaveChangesAsync();
        }

        public IGenericRepository<T> Repository<T>() where T : BaseEntity
        {
            return new GenericRepository<T>(_context);
        }

        public void Dispose()
        {
            _context.Dispose();
        }
    }
}
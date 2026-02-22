using InternSystem.Core.Entities;
using System;
using System.Threading.Tasks;

namespace InternSystem.Core.Interfaces
{
    public interface IUnitOfWork : IDisposable
    {
        IGenericRepository<T> Repository<T>() where T : BaseEntity;

        Task<int> CommitAsync();
    }
}
using RookieRise.Data.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Repository.AdminRepository
{
    public interface IAdminRepository
    {
        Task<Admin?> GetByIdAsync(Guid id);
        Task<Admin?> GetByEmailAsync(string email);
        Task<IEnumerable<Admin>> GetAllAsync();
        Task<bool> AddAsync(Admin admin);
        Task<bool> UpdateAsync(Admin admin);
        Task<bool> DeleteAsync(Guid id);
        Task<bool> LoginAsync(string email, string password);
    }
}

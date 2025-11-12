using RookieRise.Data.Entities;
using RookieRise.Service.Response;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Service.AdminService
{
    public interface IAdminService
    {
        Task<GeneralResponse<string>> RegisterAsync(Admin admin);
        Task<GeneralResponse<string>> LoginAsync(string email, string password);
        Task<GeneralResponse<Admin>> GetByIdAsync(Guid id);
        Task<GeneralResponse<IEnumerable<Admin>>> GetAllAsync();
        Task<GeneralResponse<string>> UpdateAsync(Admin admin);
        Task<GeneralResponse<string>> DeleteAsync(Guid id);
    }
}

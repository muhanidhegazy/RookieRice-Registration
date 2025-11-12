using RookieRise.Data.Entities;
using RookieRise.Service.Response;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Service.AdminService
{
    public class AdminService : IAdminService
    {
        public Task<GeneralResponse<string>> DeleteAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task<GeneralResponse<IEnumerable<Admin>>> GetAllAsync()
        {
            throw new NotImplementedException();
        }

        public Task<GeneralResponse<Admin>> GetByIdAsync(Guid id)
        {
            throw new NotImplementedException();
        }

        public Task<GeneralResponse<string>> LoginAsync(string email, string password)
        {
            throw new NotImplementedException();
        }

        public Task<GeneralResponse<string>> RegisterAsync(Admin admin)
        {
            throw new NotImplementedException();
        }

        public Task<GeneralResponse<string>> UpdateAsync(Admin admin)
        {
            throw new NotImplementedException();
        }
    }
}

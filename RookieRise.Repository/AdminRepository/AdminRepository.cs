using Microsoft.EntityFrameworkCore;
using RookieRise.Data.Context;
using RookieRise.Data.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Repository.AdminRepository
{
    public class AdminRepository : IAdminRepository
    {
        private readonly RookieRiseDbContext _context;
        public AdminRepository(RookieRiseDbContext context)
        {
            _context = context;
        }
        public Task<bool> AddAsync(Admin admin)
        {
            throw new NotImplementedException();
        }

        public async Task<bool> DeleteAsync(Guid id)
        {
            var admin = await _context.Admins.FindAsync(id);
            if (admin == null) return false;
            _context.Admins.Remove(admin);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<IEnumerable<Admin>> GetAllAsync()
        {
            return await _context.Admins.ToListAsync();
        }

        public async Task<Admin?> GetByEmailAsync(string email)
        {
            return await _context.Admins.FirstOrDefaultAsync(x => x.Email == email);
        }

        public async Task<Admin?> GetByIdAsync(Guid id)
        {
            return await _context.Admins.FindAsync(id);
        }

        public async Task<bool> LoginAsync(string email, string password)
        {
            var admin = await _context.Admins.FirstOrDefaultAsync( x=> x.Email == email && x.Password == password);
            return admin != null;
        }

        public async Task<bool> UpdateAsync(Admin admin)
        {
             _context.Admins.Update(admin);
            return await _context.SaveChangesAsync() > 0;

        }
    }
}

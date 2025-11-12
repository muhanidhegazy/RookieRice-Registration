using Microsoft.EntityFrameworkCore;
using RookieRise.Data.Context;
using RookieRise.Data.Entities;
using RookieRise.Repository.CampanyRepository.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Repository.CampanyRepository
{
    public class CampanyRepository :ICampanyRepository
    {
        private readonly RookieRiseDbContext _context;

        public CampanyRepository(RookieRiseDbContext context)
        {
            _context = context;
        }

        public async Task<Campany> GetByEmailAsync(string email)
        {
            return await _context.Campanies.FirstOrDefaultAsync(c => c.Email == email);
        }

        public async Task<bool> AddAsync(Campany company)
        {
            await _context.Campanies.AddAsync(company);
           var result= await _context.SaveChangesAsync();
            if(result>0)
                return true;
            return false;
        }

        public async Task<bool> UpdateAsync(Campany company)
        {
            _context.Campanies.Update(company);
           var result= await _context.SaveChangesAsync();
            if (result > 0)
                return true;
            return false;
        }

        public async Task<bool> Lgoin(LoginInputDto input)
        {
          var result=await _context.Campanies.FirstOrDefaultAsync(x=>x.Email == input.Email && x.Password==input.Password);
            if(result is null)
                return false;
            return true;
        }

        public async Task<Campany> GetByIdAsync(string id)
        {
            var result = _context.Campanies.FirstOrDefault(x => x.Id.ToString() == id);
            return result;
        }
    }
}

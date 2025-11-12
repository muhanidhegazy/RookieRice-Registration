using Microsoft.EntityFrameworkCore;
using RookieRise.Data.Context;
using RookieRise.Data.Entities;
using RookieRise.Repository.OTPRepository.DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Repository.OTPRepository
{
    public class OTPRepository : IOTPRepository
    {
        private readonly RookieRiseDbContext _dbContext;

        public OTPRepository(RookieRiseDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<bool> AddAsync(Otp entity)
        {
           await _dbContext.Otps.AddAsync(entity);
            var result=await _dbContext.SaveChangesAsync();
            if(result>0)
                return true;
            return false;
        }

        public async Task<bool> CheckOTP(CheckOTPinputDto input)
        {
            var result= await _dbContext.Otps.FirstOrDefaultAsync(x => x.Email==input.Email && x.OTP==input.OTP);
            if (result is null) 
                return false;
            return true;
        }

        public async Task<bool> UpdateAsync(Otp entity)
        {
             _dbContext.Otps.Update(entity);
            var result = await _dbContext.SaveChangesAsync();
            if (result > 0)
                return true;
            return false;
        }
        }
}

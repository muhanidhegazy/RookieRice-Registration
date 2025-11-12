using RookieRise.Data.Entities;
using RookieRise.Repository.OTPRepository.DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Repository.OTPRepository
{
    public interface IOTPRepository
    {
        Task<bool> CheckOTP(CheckOTPinputDto input);
        Task<bool> AddAsync(Otp entity);
        Task<bool> UpdateAsync(Otp entity);
    }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using RookieRise.Data.Entities;
using RookieRise.Repository.CampanyRepository.DTOs;
using RookieRise.Repository.OTPRepository.DTO;
using RookieRise.Service.CampanyServices.DTOs;
using RookieRise.Service.Response;



namespace RookieRise.Service.CampanyServices
{
    public interface ICampanyService
    {
        Task<GeneralResponse<string>> RegisterAsync(RegisterCompanyInputDto company);
        Task<GeneralResponse<string>> ValidateOtpAsync(CheckOTPinputDto input);
        Task<GeneralResponse<string>> SetPasswordAsync(SetPasswordInputDto input);
        Task<GeneralResponse<string>> LoginAsync(LoginInputDto input);
    }
}

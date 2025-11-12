using Microsoft.AspNetCore.Mvc;
using RookieRise.Data.Entities;
using RookieRise.Repository.CampanyRepository.DTOs;
using RookieRise.Repository.OTPRepository.DTO;
using RookieRise.Service.CampanyServices;
using RookieRise.Service.CampanyServices.DTOs;
using RookieRise.Service.Response;

namespace RookieRise.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CampanyController : ControllerBase
    {
        private readonly ICampanyService _companyService;

        public CampanyController(ICampanyService service)
        {
            _companyService = service;
        }

        [HttpPost("Register")]
        public async Task<GeneralResponse<string>> Register(RegisterCompanyInputDto input)
        {
            var result =await _companyService.RegisterAsync(input);
            return result;
        }

        [HttpPost("ValidateOTP")]
        public async Task<GeneralResponse<string>> ValidateOTP(CheckOTPinputDto input)
        {
            var result = await _companyService.ValidateOtpAsync(input);
            return result;
        }

        [HttpPost("SetPassword")]
        public async Task<GeneralResponse<string>> SetPassword(SetPasswordInputDto input)
        {
            var result = await _companyService.SetPasswordAsync(input);
            return result;
        }

        [HttpPost("Login")]
        public async Task<GeneralResponse<string>> Login(LoginInputDto input)
        {
            var result = await _companyService.LoginAsync(input);
            return result;
        }
    }
}

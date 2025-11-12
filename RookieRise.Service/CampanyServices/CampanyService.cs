using RookieRise.Data.Entities;
using RookieRise.Repository.CampanyRepository;
using RookieRise.Repository.CampanyRepository.DTOs;
using RookieRise.Repository.OTPRepository;
using RookieRise.Repository.OTPRepository.DTO;
using RookieRise.Service.CampanyServices.DTOs;
using RookieRise.Service.Mail;
using RookieRise.Service.Response;
using RookieRise.Service.Settings;
using System.Text.RegularExpressions;

namespace RookieRise.Service.CampanyServices
{
    public class CampanyService : ICampanyService
    {
        private readonly ICampanyRepository _companyRepository;
        private readonly IOTPRepository _otpRepository;
        private readonly IMailingService _mailService;


        public CampanyService(ICampanyRepository companyRepository, IMailingService mailService, IOTPRepository otpRepository)
        {
            _companyRepository = companyRepository;
            _mailService = mailService;
            _otpRepository = otpRepository;
        }

        public async Task<GeneralResponse<string>> LoginAsync(LoginInputDto input)
        {
            var result = await _companyRepository.Lgoin(input);
            if (result)
                return new GeneralResponse<string>(null, "Welcome", true);
            return new GeneralResponse<string>(null, "Invalid Email Or Password", false);
        }

        public async Task<GeneralResponse<string>> RegisterAsync(RegisterCompanyInputDto company)
        {
           var validateEmail=await _companyRepository.GetByEmailAsync(company.Email);
            if(validateEmail is not null)
                return new GeneralResponse<string>(null, "Email Already Exist", false);

            var obj= new Campany()
            {
                ArabicName = company.ArabicName,
                EnglishName = company.EnglishName,
                Email = company.Email,
                LogoPath = company.LogoPath,
                PhoneNumber = company.PhoneNumber,
                WebsiteUrl=company.WebsiteUrl,
                Password = "123",
                CreatedAt = DateTime.UtcNow
            };
            var result=await _companyRepository.AddAsync(obj);
            if (result) {
                var otp = GenerateOTP();
                await _mailService.SendEmailAsync(new MailRequest()
                {
                    ToEmail = company.Email,
                    Body = otp.ToString(),
                    Subject="You Use This OTP to verify your Company In Our System"
                });
                 await _otpRepository.AddAsync(new Otp()
                {
                    Email = company.Email,
                    OTP = otp.ToString().Trim(),
                    CreatedAt = DateTime.UtcNow

                });
                return new GeneralResponse<string>(null, "iam send your OTP", true);


               }
            return new GeneralResponse<string>(null, "Email Already Exist", false);

        }

        public async Task<GeneralResponse<string>> SetPasswordAsync(SetPasswordInputDto input)
        {
            var PasswordPattern = "^(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{7,}$";
            var isValid=Regex.IsMatch(input.Password, PasswordPattern);
            if(isValid)
            {
               var existingCompany=await _companyRepository.GetByIdAsync(input.CompanyId);
                existingCompany.Password = input.Password;
                existingCompany.UpdatedAt = DateTime.UtcNow;
             var result=   await _companyRepository.UpdateAsync(existingCompany);
                return new GeneralResponse<string>(null, "password set to the user", result);

            }
            return new GeneralResponse<string>(null, "Password should contains at least one capital letter , special character and number Password must be more that 6 chars", false);

        }

        public async Task<GeneralResponse<string>> ValidateOtpAsync(CheckOTPinputDto input)
        {
            var result =await _otpRepository.CheckOTP(input);
            if(result)
            {
                var existingCompany=await _companyRepository.GetByEmailAsync(input.Email);
                return new GeneralResponse<string>( existingCompany.Id.ToString(),"Data Retrieved Successfully",true);
            }
            return new GeneralResponse<string>(null, "Invalid OTP or Email", false);
        }

        private int GenerateOTP()
        {
            Random random = new Random();
            return random.Next(1000, 10000);
        }
    }
}

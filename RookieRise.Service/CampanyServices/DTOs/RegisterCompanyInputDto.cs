using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Service.CampanyServices.DTOs
{
    public class RegisterCompanyInputDto
    {
  
        public string ArabicName { get; set; }


        public string EnglishName { get; set; }

        [EmailAddress]
        public string Email { get; set; }

       
        public string? PhoneNumber { get; set; }

        [Url]
        public string? WebsiteUrl { get; set; }

        public string? LogoPath { get; set; }
    }
}

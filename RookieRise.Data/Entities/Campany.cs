using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Data.Entities
{
    public class Campany : BaseEntity
    {
        public Guid Id { get; set; }

        [Required]
        public string ArabicName { get; set; }

        [Required]
        public string EnglishName { get; set; }

        [Required]
        [EmailAddress]
        public string Email { get; set; }

        public string PhoneNumber { get; set; }

        [Url]
        public string WebsiteUrl { get; set; }

        public string LogoPath { get; set; }


        public string Password{ get; set; }


    }
}

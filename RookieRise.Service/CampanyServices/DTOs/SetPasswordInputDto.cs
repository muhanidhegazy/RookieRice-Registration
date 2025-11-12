using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Service.CampanyServices.DTOs
{
    public class SetPasswordInputDto
    {
        public  string CompanyId { get; set; }
        public string Password { get; set; }
    }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Data.Entities
{
    public class Admin
    {
        public Guid Id { get; set; } = Guid.NewGuid();

        public string UserName { get; set; }
        public string Email { get; set; }

        public string Password { get; set; }
        public string Role { get; set; } = "Admin"; 

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

    }
}

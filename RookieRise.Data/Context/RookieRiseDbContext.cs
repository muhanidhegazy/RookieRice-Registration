using Microsoft.EntityFrameworkCore;
using RookieRise.Data.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Data.Context
{
    public class RookieRiseDbContext : DbContext
    {
        public RookieRiseDbContext(DbContextOptions<RookieRiseDbContext> options)
            : base(options)
        {
        }

        public DbSet<Campany> Campanies { get; set; }
        public DbSet<Otp> Otps { get; set; }
        public DbSet<Admin> Admins { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

        }
    }
}

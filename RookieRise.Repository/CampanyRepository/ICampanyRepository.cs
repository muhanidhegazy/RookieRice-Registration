using RookieRise.Data.Entities;
using RookieRise.Repository.CampanyRepository.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Repository.CampanyRepository
{
    public interface ICampanyRepository
    {
        Task<Campany> GetByEmailAsync(string email);
        Task<bool> AddAsync(Campany company);
        Task<bool> UpdateAsync(Campany company);
        Task<bool> Lgoin(LoginInputDto input);
        Task<Campany> GetByIdAsync(string id);
    }
}

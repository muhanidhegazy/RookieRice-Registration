using RookieRise.Service.Settings;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RookieRise.Service.Mail
{
    public interface IMailingService
    {
        Task SendEmailAsync(MailRequest mailRequest);

    }
}

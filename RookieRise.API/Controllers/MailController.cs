using MailKit;
using Microsoft.AspNetCore.Mvc;
using RookieRise.Service.Settings;
using RookieRise.Service.Mail;


namespace RookieRise.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MailController : ControllerBase
    {
        private readonly IMailingService mailService;
        public MailController(IMailingService mailService)
        {
            this.mailService = mailService;
        }
        [HttpPost("send")]
        public async Task<IActionResult> SendMail([FromForm] MailRequest request)
        {
            try
            {
                await mailService.SendEmailAsync(request);
                return Ok();
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}

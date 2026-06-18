using LiveYourLife.Domain.Services.Interfaces;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Mail;
using System.Net;
using System.Text;
using System.Threading.Tasks;

namespace LiveYourLife.Domain.Services
{
    public class EmailSenderService : IEmailSenderService
    {
        private readonly string smtpUser;
        private readonly string smtpPass;
        private readonly string smtpHost;
        private readonly int smtpPort;

        public EmailSenderService(IConfiguration config)
        {
            smtpUser = config["EmailSettings:SmtpUser"];
            smtpPass = config["EmailSettings:SmtpPass"];
            smtpHost = config["EmailSettings:SmtpHost"];
            smtpPort = int.Parse(config["EmailSettings:SmtpPort"]);
        }

        public void SendEmail(string naar, string subject, string htmlBody)
        {
            if (string.IsNullOrWhiteSpace(naar))
                throw new ArgumentException("Een geldig e-mailadres is vereist.", nameof(naar));

            using (var mail = new MailMessage())
            {
                mail.From = new MailAddress(smtpUser);
                mail.To.Add(naar);
                mail.Subject = subject;
                mail.Body = htmlBody;
                mail.IsBodyHtml = true;

                using (var smtp = new SmtpClient(smtpHost, smtpPort))
                {
                    smtp.Credentials = new NetworkCredential(smtpUser, smtpPass);
                    smtp.EnableSsl = true;
                    smtp.DeliveryMethod = SmtpDeliveryMethod.Network;

                    smtp.Send(mail);
                }
            }
        }
    }
}

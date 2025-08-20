import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",   // Brevo SMTP host
  port: 587,                      // TLS port
  auth: {
    user: process.env.SMTP_USER,  // from your .env
    pass: process.env.SMTP_PASS   
  }
});

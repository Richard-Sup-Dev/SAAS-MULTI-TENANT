import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: Number(process.env.SMTP_PORT) || 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendVerificationEmail(to: string, code: string) {
  const info = await transporter.sendMail({
    from: 'no-reply@saas.com',
    to,
    subject: 'Código de verificação',
    text: `Seu código de verificação é: ${code}`,
    html: `<p>Seu código de verificação é: <b>${code}</b></p>`
  });
  return info;
}

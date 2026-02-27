"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendVerificationEmail = sendVerificationEmail;
const nodemailer_1 = __importDefault(require("nodemailer"));
const transporter = nodemailer_1.default.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: Number(process.env.SMTP_PORT) || 587,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});
async function sendVerificationEmail(to, code) {
    const info = await transporter.sendMail({
        from: 'no-reply@saas.com',
        to,
        subject: 'Código de verificação',
        text: `Seu código de verificação é: ${code}`,
        html: `<p>Seu código de verificação é: <b>${code}</b></p>`
    });
    return info;
}

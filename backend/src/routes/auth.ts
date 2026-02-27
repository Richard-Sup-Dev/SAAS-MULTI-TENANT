
import { Router, Request, Response } from 'express';
import * as jwt from 'jsonwebtoken';
import { prisma } from '../prisma';
import * as bcrypt from 'bcryptjs';
import { JWT_SECRET } from '../config';
import { sendVerificationEmail } from '../utils/mailer';
import crypto from 'crypto';
import { loginLimiter } from '../middlewares/loginLimiter';
// Armazenamento simples de códigos de verificação e tokens de reset (em memória)
const emailCodes: Record<string, { code: string, expires: number }> = {};
const resetTokens: Record<string, { token: string, expires: number }> = {};

// Solicitar recuperação de senha
router.post('/forgot-password', async (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'E-mail obrigatório.' });
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(200).json({ success: true }); // Não revela se existe
  const token = crypto.randomBytes(32).toString('hex');
  resetTokens[email] = { token, expires: Date.now() + 60 * 60 * 1000 };
  // Envia e-mail com link de redefinição (simples)
  await sendVerificationEmail(email, `Token de reset: ${token}`);
  res.json({ success: true });
});

// Redefinir senha
router.post('/reset-password', async (req: Request, res: Response) => {
  const { email, token, password } = req.body;
  if (!email || !token || !password) return res.status(400).json({ error: 'Campos obrigatórios.' });
  const entry = resetTokens[email];
  if (!entry || entry.token !== token || entry.expires < Date.now()) {
    return res.status(400).json({ error: 'Token inválido ou expirado.' });
  }
  const hashed = await bcrypt.hash(password, 10);
  await prisma.user.update({ where: { email }, data: { password: hashed } });
  delete resetTokens[email];
  res.json({ success: true });
});
const router = Router();

// Enviar código de verificação
router.post('/send-verification', async (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'E-mail obrigatório.' });
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  emailCodes[email] = { code, expires: Date.now() + 10 * 60 * 1000 };
  try {
    await sendVerificationEmail(email, code);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao enviar e-mail de verificação.' });
  }
});


// Login
router.post('/login', loginLimiter, async (req: Request, res: Response) => {
  console.log('REQ.BODY LOGIN:', req.body);
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ error: 'Usuário ou senha inválidos' });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Usuário ou senha inválidos' });
  // Expiração reduzida para 1h por segurança
  const token = jwt.sign({ userId: user.id, companyId: user.companyId, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
  // TODO: Implementar rotação de refresh token
  res.json({ token });
});

// Registro público
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { name, email, password, companyName, code } = req.body;
    if (!name || !email || !password || !companyName || !code) {
      return res.status(400).json({ error: 'Preencha todos os campos obrigatórios.' });
    }
    // Verifica código de verificação
    const entry = emailCodes[email];
    if (!entry || entry.code !== code || entry.expires < Date.now()) {
      return res.status(400).json({ error: 'Código de verificação inválido ou expirado.' });
    }
    // Verifica se já existe usuário
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(409).json({ error: 'E-mail já cadastrado.' });
    // Busca plano padrão (Basic)
    const plan = await prisma.plan.findFirst({ where: { name: 'Basic' } });
    if (!plan) return res.status(500).json({ error: 'Plano padrão não encontrado' });
    // Cria empresa vinculada ao plano
    const company = await prisma.company.create({ data: { name: companyName, plan: { connect: { id: plan.id } } } });
    // Cria usuário ADMIN vinculado à empresa
    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
        role: 'ADMIN',
        companyId: company.id
      }
    });
    // Gera token
    const token = jwt.sign({ userId: user.id, companyId: company.id, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
    delete emailCodes[email];
    res.status(201).json({ token });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao registrar usuário', details: err });
  }
});

export default router;

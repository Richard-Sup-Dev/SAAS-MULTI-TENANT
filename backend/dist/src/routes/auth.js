"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jwt = __importStar(require("jsonwebtoken"));
const prisma_1 = require("../prisma");
const bcrypt = __importStar(require("bcryptjs"));
const config_1 = require("../config");
const mailer_1 = require("../utils/mailer");
// Armazenamento simples de códigos de verificação (em memória)
const emailCodes = {};
const router = (0, express_1.Router)();
// Enviar código de verificação
router.post('/send-verification', async (req, res) => {
    const { email } = req.body;
    if (!email)
        return res.status(400).json({ error: 'E-mail obrigatório.' });
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    emailCodes[email] = { code, expires: Date.now() + 10 * 60 * 1000 };
    try {
        await (0, mailer_1.sendVerificationEmail)(email, code);
        res.json({ success: true });
    }
    catch (err) {
        res.status(500).json({ error: 'Erro ao enviar e-mail de verificação.' });
    }
});
// Login
router.post('/login', async (req, res) => {
    console.log('REQ.BODY LOGIN:', req.body);
    const { email, password } = req.body;
    const user = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!user)
        return res.status(401).json({ error: 'Usuário ou senha inválidos' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
        return res.status(401).json({ error: 'Usuário ou senha inválidos' });
    const token = jwt.sign({ userId: user.id, companyId: user.companyId, role: user.role }, config_1.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token });
});
// Registro público
router.post('/register', async (req, res) => {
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
        const existing = await prisma_1.prisma.user.findUnique({ where: { email } });
        if (existing)
            return res.status(409).json({ error: 'E-mail já cadastrado.' });
        // Busca plano padrão (Basic)
        const plan = await prisma_1.prisma.plan.findFirst({ where: { name: 'Basic' } });
        if (!plan)
            return res.status(500).json({ error: 'Plano padrão não encontrado' });
        // Cria empresa vinculada ao plano
        const company = await prisma_1.prisma.company.create({ data: { name: companyName, plan: { connect: { id: plan.id } } } });
        // Cria usuário ADMIN vinculado à empresa
        const hashed = await bcrypt.hash(password, 10);
        const user = await prisma_1.prisma.user.create({
            data: {
                name,
                email,
                password: hashed,
                role: 'ADMIN',
                companyId: company.id
            }
        });
        // Gera token
        const token = jwt.sign({ userId: user.id, companyId: company.id, role: user.role }, config_1.JWT_SECRET, { expiresIn: '8h' });
        delete emailCodes[email];
        res.status(201).json({ token });
    }
    catch (err) {
        res.status(500).json({ error: 'Erro ao registrar usuário', details: err });
    }
});
exports.default = router;

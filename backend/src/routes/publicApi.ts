import { Router } from 'express';
import { prisma } from '../prisma';

const router = Router();

// Exemplo: GET /public/companies
router.get('/companies', async (req, res) => {
  const companies = await prisma.company.findMany({ select: { id: true, name: true } });
  res.json(companies);
});

// Exemplo: GET /public/plans
router.get('/plans', async (req, res) => {
  const plans = await prisma.plan.findMany({ select: { id: true, name: true, price: true, description: true } });
  res.json(plans);
});

// Exemplo: GET /public/status
router.get('/status', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;

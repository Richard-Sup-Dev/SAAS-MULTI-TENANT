import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => res.json({ status: 'ok' }));
router.get('/liveness', (req, res) => res.status(200).json({ status: 'alive' }));
router.get('/readiness', async (req, res) => {
  try {
    const db = require('../repositories/companyRepository');
    await db.default?.countCompanies?.() ?? Promise.resolve();
    res.status(200).json({ status: 'ready' });
  } catch (e) {
    const errorMsg = (e instanceof Error) ? e.message : String(e);
    res.status(500).json({ status: 'not-ready', error: errorMsg });
  }
});

export default router;

import { Router } from 'express';
import { webhookService } from '../webhooks/webhookService';
import { reportService } from '../reports/reportService';
import { auditService } from '../audit/auditService';
import { analyticsService } from '../analytics/analyticsService';
import { notificationService } from '../notifications/notificationService';
import { exportService } from '../export/exportService';
import { authenticateJWT } from '../middlewares/auth';

const router = Router();

// Webhooks
router.post('/webhooks/register', authenticateJWT, async (req, res) => {
  // Garante que o companyId do JWT é usado
  const { url, event } = req.body;
  const companyId = req.user!.companyId;
  await webhookService.register({ url, event, companyId });
  res.status(201).json({ message: 'Webhook registrado' });
});
router.post('/webhooks/trigger', authenticateJWT, async (req, res) => {
  await webhookService.trigger(req.body.event, req.user!.companyId, req.body.payload);
  res.json({ message: 'Webhooks disparados' });
});
router.get('/webhooks', authenticateJWT, async (req, res) => {
  const companyId = req.user!.companyId;
  const webhooks = await webhookService.list(companyId);
  res.json(webhooks);
});

// Relatórios
router.get('/reports/user-count', authenticateJWT, async (req, res) => {
  const count = await reportService.userCountByCompany(req.user!.companyId);
  res.json({ count });
});
router.get('/reports/tasks-by-status', authenticateJWT, async (req, res) => {
  const stats = await reportService.tasksByStatus(req.user!.companyId);
  res.json(stats);
});

// Auditoria
router.get('/audit', authenticateJWT, async (req, res) => {
  const logs = await auditService.getByCompany(req.user!.companyId);
  res.json(logs);
});

// Analytics
router.get('/analytics/logins', authenticateJWT, async (req, res) => {
  const count = await analyticsService.countLogins(req.user!.companyId);
  res.json({ count });
});
router.get('/analytics/tasks-completed', authenticateJWT, async (req, res) => {
  const count = await analyticsService.countTasksCompleted(req.user!.companyId);
  res.json({ count });
});

// Notificações
router.post('/notifications/send', authenticateJWT, async (req, res) => {
  await notificationService.send(req.body);
  res.json({ message: 'Notificação enviada (simulada)' });
});

// Exportação de dados
router.get('/export/users', authenticateJWT, async (req, res) => {
  const data = await exportService.exportUsers(req.user!.companyId);
  res.setHeader('Content-Type', 'application/json');
  res.send(data);
});
router.get('/export/clients', authenticateJWT, async (req, res) => {
  const data = await exportService.exportClients(req.user!.companyId);
  res.setHeader('Content-Type', 'application/json');
  res.send(data);
});

export default router;

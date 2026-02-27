"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const webhookService_1 = require("../webhooks/webhookService");
const reportService_1 = require("../reports/reportService");
const auditService_1 = require("../audit/auditService");
const analyticsService_1 = require("../analytics/analyticsService");
const notificationService_1 = require("../notifications/notificationService");
const exportService_1 = require("../export/exportService");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
// Webhooks
router.post('/webhooks/register', auth_1.authenticateJWT, async (req, res) => {
    await webhookService_1.webhookService.register(req.body);
    res.status(201).json({ message: 'Webhook registrado' });
});
router.post('/webhooks/trigger', auth_1.authenticateJWT, async (req, res) => {
    await webhookService_1.webhookService.trigger(req.body.event, req.user.companyId, req.body.payload);
    res.json({ message: 'Webhooks disparados' });
});
router.get('/webhooks', auth_1.authenticateJWT, async (req, res) => {
    const webhooks = await webhookService_1.webhookService.list(req.user.companyId);
    res.json(webhooks);
});
// Relatórios
router.get('/reports/user-count', auth_1.authenticateJWT, async (req, res) => {
    const count = await reportService_1.reportService.userCountByCompany(req.user.companyId);
    res.json({ count });
});
router.get('/reports/tasks-by-status', auth_1.authenticateJWT, async (req, res) => {
    const stats = await reportService_1.reportService.tasksByStatus(req.user.companyId);
    res.json(stats);
});
// Auditoria
router.get('/audit', auth_1.authenticateJWT, async (req, res) => {
    const logs = await auditService_1.auditService.getByCompany(req.user.companyId);
    res.json(logs);
});
// Analytics
router.get('/analytics/logins', auth_1.authenticateJWT, async (req, res) => {
    const count = await analyticsService_1.analyticsService.countLogins(req.user.companyId);
    res.json({ count });
});
router.get('/analytics/tasks-completed', auth_1.authenticateJWT, async (req, res) => {
    const count = await analyticsService_1.analyticsService.countTasksCompleted(req.user.companyId);
    res.json({ count });
});
// Notificações
router.post('/notifications/send', auth_1.authenticateJWT, async (req, res) => {
    await notificationService_1.notificationService.send(req.body);
    res.json({ message: 'Notificação enviada (simulada)' });
});
// Exportação de dados
router.get('/export/users', auth_1.authenticateJWT, async (req, res) => {
    const data = await exportService_1.exportService.exportUsers(req.user.companyId);
    res.setHeader('Content-Type', 'application/json');
    res.send(data);
});
router.get('/export/clients', auth_1.authenticateJWT, async (req, res) => {
    const data = await exportService_1.exportService.exportClients(req.user.companyId);
    res.setHeader('Content-Type', 'application/json');
    res.send(data);
});
exports.default = router;

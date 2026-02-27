"use strict";
// Responsável por registrar e disparar webhooks para eventos do sistema
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.webhookService = void 0;
const axios_1 = __importDefault(require("axios"));
const webhookRepository_1 = require("./webhookRepository");
exports.webhookService = {
    async register(webhook) {
        return webhookRepository_1.webhookRepository.create(webhook);
    },
    async trigger(event, companyId, payload) {
        const targets = await webhookRepository_1.webhookRepository.findByEventAndCompany(event, companyId);
        for (const wh of targets) {
            try {
                await axios_1.default.post(wh.url, payload);
            }
            catch (err) {
                // Caso ocorra erro ao enviar o webhook, apenas registra no log
                console.error(`[WEBHOOK] Falha ao enviar para ${wh.url}:`, err);
            }
        }
    },
    async list(companyId) {
        return webhookRepository_1.webhookRepository.findByCompany(companyId);
    }
};

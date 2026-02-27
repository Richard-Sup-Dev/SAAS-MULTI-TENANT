// Responsável por registrar e disparar webhooks para eventos do sistema

import axios from 'axios';
import { webhookRepository } from './webhookRepository';

export type WebhookEvent = 'user.created' | 'user.deleted' | 'company.created' | 'company.deleted' | 'task.completed';

export interface Webhook {
  id: string;
  url: string;
  event: WebhookEvent;
  companyId: string;
}


export const webhookService = {
  async register(webhook: { url: string; event: string; companyId: string }) {
    return webhookRepository.create(webhook);
  },
  async trigger(event: WebhookEvent, companyId: string, payload: any) {
    const targets = await webhookRepository.findByEventAndCompany(event, companyId);
    for (const wh of targets) {
      try {
        await axios.post(wh.url, payload);
      } catch (err) {
        // Caso ocorra erro ao enviar o webhook, apenas registra no log
        console.error(`[WEBHOOK] Falha ao enviar para ${wh.url}:`, err);
      }
    }
  },
  async list(companyId: string) {
    return webhookRepository.findByCompany(companyId);
  }
};

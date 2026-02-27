// Serviço de Notificações: simulação de envio de notificações para usuários

export type NotificationType = 'EMAIL' | 'INAPP';

export interface Notification {
  userId: string;
  companyId: string;
  type: NotificationType;
  message: string;
}

export const notificationService = {
  async send(notification: Notification) {
    // Simulação: apenas loga, pode ser expandido para email real ou push
    console.log(`[NOTIFICATION] (${notification.type}) Para usuário ${notification.userId}: ${notification.message}`);
  }
};

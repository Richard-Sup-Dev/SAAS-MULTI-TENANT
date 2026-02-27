"use strict";
// Serviço de Notificações: simulação de envio de notificações para usuários
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationService = void 0;
exports.notificationService = {
    async send(notification) {
        // Simulação: apenas loga, pode ser expandido para email real ou push
        console.log(`[NOTIFICATION] (${notification.type}) Para usuário ${notification.userId}: ${notification.message}`);
    }
};

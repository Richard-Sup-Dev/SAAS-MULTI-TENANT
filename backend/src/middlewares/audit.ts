import { Request, Response, NextFunction } from 'express';
import { logService } from '../services/logService';

// Middleware para auditar ações sensíveis (criação, atualização, deleção)
export async function auditSensitiveAction(req: Request, res: Response, next: NextFunction) {
  // Só audita métodos sensíveis
  const sensitiveMethods = ['POST', 'PUT', 'PATCH', 'DELETE'];
  if (!sensitiveMethods.includes(req.method)) return next();

  // Aguarda resposta para logar resultado
  const oldSend = res.send;
  res.send = async function (body?: any): Promise<Response<any, Record<string, any>>> {
    // Só loga se usuário autenticado e não for demo
    if (req.user?.userId && req.user.userId !== 'demo') {
      try {
        await logService.createLog({
          action: `[AUDIT] ${req.method} ${req.originalUrl}`,
          user: { connect: { id: req.user.userId } },
          company: { connect: { id: req.user.companyId } },
        });
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Erro ao auditar ação sensível:', err);
      }
    }
    // @ts-ignore
    return oldSend.apply(this, arguments);
  };
  next();
}

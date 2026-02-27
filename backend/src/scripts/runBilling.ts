// Script para rodar cobrança automatizada de todos os clientes
import { billingService } from '../services/billingService';

(async () => {
  await billingService.chargeAllCompanies();
  // eslint-disable-next-line no-console
  console.log('Cobrança automatizada executada com sucesso!');
  process.exit(0);
})();

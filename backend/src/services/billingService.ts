// Serviço de cobrança automatizada (mock para integração futura com Stripe/Pagar.me)
import { prisma } from '../prisma';

export const billingService = {
  async chargeAllCompanies() {
    // Busca todas as empresas e seus planos
    const companies = await prisma.company.findMany({
      include: { plan: true }
    });
    for (const company of companies) {
      // Exemplo: lógica de cobrança (mock)
      if (company.plan.price > 0) {
        // Aqui integraria com Stripe/Pagar.me
        // await stripe.charge(...)
        await prisma.billingLog.create({
          data: {
            companyId: company.id,
            amount: company.plan.price,
            status: 'PAID',
            description: `Cobrança mensal do plano ${company.plan.name}`,
            paidAt: new Date()
          }
        });
      }
    }
    return true;
  }
};

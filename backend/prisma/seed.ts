import "dotenv/config";
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Cria planos
  const planBasic = await prisma.plan.upsert({
    where: { name: 'Basic' },
    update: {},
    create: {
      name: 'Basic',
      description: 'Plano básico para testes',
    },
  });
  const planPro = await prisma.plan.upsert({
    where: { name: 'Pro' },
    update: {},
    create: {
      name: 'Pro',
      description: 'Plano profissional',
    },
  });

  // Cria empresas de teste, cada uma com um plano
  let company = await prisma.company.findFirst({ where: { name: 'Empresa Teste' } });
  if (!company) {
    company = await prisma.company.create({
      data: {
        name: 'Empresa Teste',
        planId: planBasic.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  }
  let companyPro = await prisma.company.findFirst({ where: { name: 'Empresa Pro' } });
  if (!companyPro) {
    companyPro = await prisma.company.create({
      data: {
        name: 'Empresa Pro',
        planId: planPro.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  }

  // Cria usuário admin
  const password = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@empresa.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@empresa.com',
      password,
      role: 'ADMIN',
      companyId: company.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  });

  console.log('Seed concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

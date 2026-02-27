
import { prisma } from '../prisma';

export async function cleanDatabase() {
  // Ordem importa por FK: Task -> Client/User -> Company -> Plan
  await prisma.log.deleteMany();
  await prisma.task.deleteMany();
  await prisma.client.deleteMany();
  await prisma.user.deleteMany();
  await prisma.company.deleteMany();
  // Não limpa Plan para não perder o plano Basic do seed
}

// Se rodado diretamente
if (require.main === module) {
  cleanDatabase().then(() => {
    console.log('Banco limpo');
    process.exit(0);
  });
}

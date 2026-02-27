import { PrismaClient } from '@prisma/client';

// Centraliza a instância do Prisma para evitar múltiplas conexões
export const prisma = new PrismaClient();

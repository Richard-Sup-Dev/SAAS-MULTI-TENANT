import { clientRepository } from '../repositories/clientRepository';
import { Prisma } from '@prisma/client';

export const clientService = {
  createClient: async (data: Prisma.ClientCreateInput) => {
    return clientRepository.create(data);
  },
  getClient: async (id: string) => {
    return clientRepository.findById(id);
  },
  getClientsByCompany: async (companyId: string) => {
    return clientRepository.findAllByCompany(companyId);
  },
  updateClient: async (id: string, data: Prisma.ClientUpdateInput) => {
    return clientRepository.update(id, data);
  },
  deleteClient: async (id: string) => {
    return clientRepository.delete(id);
  },
};

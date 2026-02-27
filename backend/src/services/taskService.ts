import { taskRepository } from '../repositories/taskRepository';
import { Prisma } from '@prisma/client';

export const taskService = {
  createTask: async (data: Prisma.TaskCreateInput) => {
    return taskRepository.create(data);
  },
  getTask: async (id: string) => {
    return taskRepository.findById(id);
  },
  getTasksByCompany: async (companyId: string) => {
    return taskRepository.findAllByCompany(companyId);
  },
  updateTask: async (id: string, data: Prisma.TaskUpdateInput) => {
    return taskRepository.update(id, data);
  },
  deleteTask: async (id: string) => {
    return taskRepository.delete(id);
  },
};

import { userRepository } from '../repositories/userRepository';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

export const userService = {
  createUser: async (data: Prisma.UserCreateInput) => {
    const hashed = await bcrypt.hash(data.password, 10);
    return userRepository.create({ ...data, password: hashed });
  },
  getUser: async (id: string) => {
    return userRepository.findById(id);
  },
  getUsersByCompany: async (companyId: string) => {
    return userRepository.findAllByCompany(companyId);
  },
  updateUser: async (id: string, data: Prisma.UserUpdateInput) => {
    if (data.password && typeof data.password === 'string') {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return userRepository.update(id, data);
  },
  deleteUser: async (id: string) => {
    return userRepository.delete(id);
  },
};

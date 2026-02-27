"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskService = void 0;
const taskRepository_1 = require("../repositories/taskRepository");
exports.taskService = {
    createTask: async (data) => {
        return taskRepository_1.taskRepository.create(data);
    },
    getTask: async (id) => {
        return taskRepository_1.taskRepository.findById(id);
    },
    getTasksByCompany: async (companyId) => {
        return taskRepository_1.taskRepository.findAllByCompany(companyId);
    },
    updateTask: async (id, data) => {
        return taskRepository_1.taskRepository.update(id, data);
    },
    deleteTask: async (id) => {
        return taskRepository_1.taskRepository.delete(id);
    },
};

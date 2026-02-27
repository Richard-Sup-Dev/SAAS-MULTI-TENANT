"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clientService = void 0;
const clientRepository_1 = require("../repositories/clientRepository");
exports.clientService = {
    createClient: async (data) => {
        return clientRepository_1.clientRepository.create(data);
    },
    getClient: async (id) => {
        return clientRepository_1.clientRepository.findById(id);
    },
    getClientsByCompany: async (companyId) => {
        return clientRepository_1.clientRepository.findAllByCompany(companyId);
    },
    updateClient: async (id, data) => {
        return clientRepository_1.clientRepository.update(id, data);
    },
    deleteClient: async (id) => {
        return clientRepository_1.clientRepository.delete(id);
    },
};

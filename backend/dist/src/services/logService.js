"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logService = void 0;
const logRepository_1 = require("../repositories/logRepository");
exports.logService = {
    createLog: async (data) => {
        return logRepository_1.logRepository.create(data);
    },
    getLogsByCompany: async (companyId) => {
        return logRepository_1.logRepository.findAllByCompany(companyId);
    },
};

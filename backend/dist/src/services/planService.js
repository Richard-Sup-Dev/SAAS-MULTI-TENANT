"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.planService = void 0;
const planRepository_1 = require("../repositories/planRepository");
exports.planService = {
    createPlan: async (data) => {
        return planRepository_1.planRepository.create(data);
    },
    getPlan: async (id) => {
        return planRepository_1.planRepository.findById(id);
    },
    getPlans: async () => {
        return planRepository_1.planRepository.findAll();
    },
    updatePlan: async (id, data) => {
        return planRepository_1.planRepository.update(id, data);
    },
    deletePlan: async (id) => {
        return planRepository_1.planRepository.delete(id);
    },
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const companyController_1 = require("../controllers/companyController");
const role_1 = require("../middlewares/role");
const router = (0, express_1.Router)();
// Apenas ADMIN pode criar, atualizar ou deletar empresas
router.post('/', (0, role_1.requireRole)('ADMIN'), companyController_1.companyController.create);
router.put('/:id', (0, role_1.requireRole)('ADMIN'), companyController_1.companyController.update);
router.delete('/:id', (0, role_1.requireRole)('ADMIN'), companyController_1.companyController.delete);
// ADMIN e EMPLOYEE podem consultar
router.get('/:id', companyController_1.companyController.get);
exports.default = router;

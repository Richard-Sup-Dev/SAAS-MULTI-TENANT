"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tenantIsolation = tenantIsolation;
function tenantIsolation(req, res, next) {
    var _a;
    // Permite criar uma empresa mesmo que ainda não exista companyId
    if (req.method === 'POST' &&
        req.path === '/companies') {
        return next();
    }
    if (!((_a = req.user) === null || _a === void 0 ? void 0 : _a.companyId)) {
        return res.status(403).json({ error: 'Acesso negado: empresa não identificada.' });
    }
    next();
}

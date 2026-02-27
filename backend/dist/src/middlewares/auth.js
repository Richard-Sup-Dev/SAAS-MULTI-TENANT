"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateJWT = authenticateJWT;
const jwt = __importStar(require("jsonwebtoken"));
const config_1 = require("../config");
function authenticateJWT(req, res, next) {
    var _a, _b, _c, _d;
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Token não fornecido' });
    }
    const token = authHeader.split(' ')[1];
    // Aceita o token de demonstração para facilitar testes e exemplos
    if (token === "demo-token") {
        // Permite informar o companyId pelo body ou query string durante testes multi-tenant
        let companyId = ((_a = req.body) === null || _a === void 0 ? void 0 : _a.companyId) || ((_b = req.query) === null || _b === void 0 ? void 0 : _b.companyId) || "demo-company";
        req.user = {
            userId: "demo",
            companyId,
            role: "ADMIN"
        };
        return next();
    }
    try {
        const payload = jwt.verify(token, config_1.JWT_SECRET);
        // Permite sobrescrever o companyId via body/query para facilitar cenários de teste multi-tenant
        let companyId = payload.companyId;
        if ((_c = req.body) === null || _c === void 0 ? void 0 : _c.companyId)
            companyId = req.body.companyId;
        if ((_d = req.query) === null || _d === void 0 ? void 0 : _d.companyId)
            companyId = req.query.companyId;
        req.user = Object.assign(Object.assign({}, payload), { companyId });
        console.log('[AUTH] Payload JWT:', payload);
        console.log('[AUTH] companyId final:', companyId);
        next();
    }
    catch (err) {
        console.error('[AUTH] Erro ao verificar token:', err);
        return res.status(401).json({ error: 'Token inválido' });
    }
}

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.securityMiddlewares = securityMiddlewares;
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const cors_1 = __importDefault(require("cors"));
function securityMiddlewares() {
    // Helmet para headers de segurança
    const helmetMw = (0, helmet_1.default)();
    // Rate limiting
    const limiter = (0, express_rate_limit_1.default)({
        windowMs: (parseInt(process.env.RATE_LIMIT_WINDOW || '15', 10) * 60 * 1000), // minutos
        max: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
        standardHeaders: true,
        legacyHeaders: false,
    });
    // CORS restrito
    const allowedOrigins = [
        'http://localhost:3000',
        'http://localhost:3001',
        'http://127.0.0.1:3000',
        'http://127.0.0.1:3001'
    ];
    const corsMw = (0, cors_1.default)({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
            }
            else {
                callback(new Error('Not allowed by CORS'));
            }
        },
        credentials: true,
    });
    return [helmetMw, limiter, corsMw];
}

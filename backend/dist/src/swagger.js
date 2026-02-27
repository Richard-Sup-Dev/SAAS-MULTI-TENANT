"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerRouter = void 0;
const express_1 = __importDefault(require("express"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const swaggerFile = path_1.default.resolve(__dirname, '../swagger.json');
let swaggerDocument = {};
try {
    const fileContent = fs_1.default.readFileSync(swaggerFile, 'utf-8');
    if (fileContent.trim().length === 0) {
        console.error('swagger.json está vazio!');
        swaggerDocument = { openapi: '3.0.0', info: { title: 'Swagger vazio', version: '0.0.0' } };
    }
    else {
        swaggerDocument = JSON.parse(fileContent);
    }
}
catch (err) {
    console.error('Erro ao ler ou parsear swagger.json:', err);
    swaggerDocument = { openapi: '3.0.0', info: { title: 'Swagger inválido', version: '0.0.0' } };
}
exports.swaggerRouter = express_1.default.Router();
exports.swaggerRouter.use('/', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerDocument));

import express from 'express';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'path';

const swaggerFile = path.resolve(__dirname, '../swagger.json');
let swaggerDocument: any = {};
try {
	const fileContent = fs.readFileSync(swaggerFile, 'utf-8');
	if (fileContent.trim().length === 0) {
		console.error('swagger.json está vazio!');
		swaggerDocument = { openapi: '3.0.0', info: { title: 'Swagger vazio', version: '0.0.0' } };
	} else {
		swaggerDocument = JSON.parse(fileContent);
	}
} catch (err) {
	console.error('Erro ao ler ou parsear swagger.json:', err);
	swaggerDocument = { openapi: '3.0.0', info: { title: 'Swagger inválido', version: '0.0.0' } };
}

export const swaggerRouter = express.Router();
swaggerRouter.use('/', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

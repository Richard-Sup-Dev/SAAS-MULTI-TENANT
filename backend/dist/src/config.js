"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DATABASE_URL = exports.JWT_SECRET = void 0;
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '../.env') });
exports.JWT_SECRET = process.env.JWT_SECRET || 'changeme';
exports.DATABASE_URL = process.env.DATABASE_URL || '';

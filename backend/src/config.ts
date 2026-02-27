
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '../.env') });

export const JWT_SECRET = process.env.JWT_SECRET || 'changeme';
export const DATABASE_URL = process.env.DATABASE_URL || '';

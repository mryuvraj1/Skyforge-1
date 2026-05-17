import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool } from './pool.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sql = fs.readFileSync(path.resolve(__dirname, '../../sql/schema.sql'), 'utf8');
await pool.query(sql);
console.log('Database schema applied');
await pool.end();

import pg from 'pg';
import { env } from '../config/env.js';

export const pool = new pg.Pool({ connectionString: env.databaseUrl });

export async function query(text, params = []) {
  const started = Date.now();
  const result = await pool.query(text, params);
  if (env.nodeEnv !== 'production') console.log('sql', { rows: result.rowCount, ms: Date.now() - started });
  return result;
}

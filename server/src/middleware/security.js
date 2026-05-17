import rateLimit from 'express-rate-limit';
import { query } from '../db/pool.js';

export const apiLimiter = rateLimit({ windowMs: 60_000, limit: 240 });
export const authLimiter = rateLimit({ windowMs: 15 * 60_000, limit: 20 });

export function audit(action) {
  return (req, res, next) => {
    res.on('finish', () => {
      if (res.statusCode < 400) {
        query('INSERT INTO audit_logs (actor_id,action,target,ip,metadata) VALUES ($1,$2,$3,$4,$5)', [
          req.user?.id || null,
          action,
          req.originalUrl,
          req.ip,
          JSON.stringify({ method: req.method })
        ]).catch(() => {});
      }
    });
    next();
  };
}

import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { env } from '../config/env.js';

export function signAccess(user) {
  return jwt.sign({ id: user.id, role: user.role }, env.jwtSecret, { expiresIn: '20m' });
}

export function signRefresh(user) {
  return jwt.sign({ id: user.id, nonce: crypto.randomUUID() }, env.jwtRefreshSecret, { expiresIn: '14d' });
}

export function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

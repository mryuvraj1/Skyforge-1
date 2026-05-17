import express from 'express';
import bcrypt from 'bcryptjs';
import axios from 'axios';
import { z } from 'zod';
import { env } from '../config/env.js';
import { query } from '../db/pool.js';
import { authLimiter } from '../middleware/security.js';
import { auth } from '../middleware/auth.js';
import { hashToken, signAccess, signRefresh } from '../utils/tokens.js';

const router = express.Router();
const registerSchema = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(8) });

function payload(user, refreshToken = signRefresh(user)) {
  return { user, accessToken: signAccess(user), refreshToken };
}

router.post('/register', authLimiter, async (req, res, next) => {
  try {
    const body = registerSchema.parse(req.body);
    const exists = (await query('SELECT id FROM users WHERE email=$1', [body.email])).rows[0];
    if (exists) return res.status(409).json({ message: 'Account already exists' });
    const hash = await bcrypt.hash(body.password, 12);
    const user = (await query(
      'INSERT INTO users (name,email,password_hash) VALUES ($1,$2,$3) RETURNING id,name,email,role,wallet_balance',
      [body.name, body.email, hash]
    )).rows[0];
    res.status(201).json(payload(user));
  } catch (err) { next(err); }
});

router.post('/login', authLimiter, async (req, res, next) => {
  try {
    const user = (await query('SELECT id,name,email,role,password_hash,wallet_balance,suspended FROM users WHERE email=$1', [req.body.email])).rows[0];
    if (!user || !user.password_hash || !(await bcrypt.compare(req.body.password, user.password_hash))) return res.status(401).json({ message: 'Invalid credentials' });
    if (user.suspended) return res.status(403).json({ message: 'Account suspended' });
    delete user.password_hash;
    const refreshToken = signRefresh(user);
    await query('INSERT INTO sessions (user_id,refresh_token_hash,ip,user_agent,expires_at) VALUES ($1,$2,$3,$4,now()+interval \'14 days\')', [user.id, hashToken(refreshToken), req.ip, req.headers['user-agent']]);
    res.json(payload(user, refreshToken));
  } catch (err) { next(err); }
});

router.get('/discord', (req, res) => {
  if (!env.discordClientId) return res.status(400).json({ message: 'Discord OAuth is not configured' });
  const params = new URLSearchParams({ client_id: env.discordClientId, redirect_uri: env.discordCallbackUrl, response_type: 'code', scope: 'identify email' });
  res.redirect(`https://discord.com/oauth2/authorize?${params}`);
});

router.get('/discord/callback', async (req, res, next) => {
  try {
    const token = await axios.post('https://discord.com/api/oauth2/token', new URLSearchParams({
      client_id: env.discordClientId,
      client_secret: env.discordClientSecret,
      grant_type: 'authorization_code',
      code: req.query.code,
      redirect_uri: env.discordCallbackUrl
    }), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
    const profile = await axios.get('https://discord.com/api/users/@me', { headers: { Authorization: `Bearer ${token.data.access_token}` } });
    const avatar = profile.data.avatar ? `https://cdn.discordapp.com/avatars/${profile.data.id}/${profile.data.avatar}.png` : null;
    let user = (await query('SELECT id,name,email,role,wallet_balance FROM users WHERE email=$1 OR discord_id=$2', [profile.data.email, profile.data.id])).rows[0];
    if (!user) {
      user = (await query('INSERT INTO users (name,email,discord_id,avatar,email_verified) VALUES ($1,$2,$3,$4,true) RETURNING id,name,email,role,wallet_balance', [profile.data.global_name || profile.data.username, profile.data.email, profile.data.id, avatar])).rows[0];
    }
    const data = payload(user);
    res.redirect(`${env.clientUrl}/login?accessToken=${data.accessToken}&refreshToken=${data.refreshToken}`);
  } catch (err) { next(err); }
});

router.get('/me', auth, (req, res) => res.json(req.user));
router.post('/forgot-password', (req, res) => res.json({ message: 'Password reset email queued in demo mode' }));
router.post('/verify-email', auth, (req, res) => res.json({ message: 'Email verified in demo mode' }));
router.post('/2fa/setup', auth, (req, res) => res.json({ secret: 'DEMO-2FA-SECRET', qr: 'otpauth://totp/GTXNodes' }));

export default router;

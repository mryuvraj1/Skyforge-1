import express from 'express';
import { auth } from '../middleware/auth.js';
import { query } from '../db/pool.js';

const router = express.Router();
router.use(auth);
router.get('/tickets', async (req, res) => res.json((await query('SELECT * FROM tickets WHERE user_id=$1 ORDER BY created_at DESC', [req.user.id])).rows));
router.post('/tickets', async (req, res) => {
  const messages = JSON.stringify([{ author: req.user.id, body: req.body.message, at: new Date() }]);
  const row = (await query('INSERT INTO tickets (user_id,subject,category,priority,messages) VALUES ($1,$2,$3,$4,$5) RETURNING *', [req.user.id, req.body.subject, req.body.category || 'support', req.body.priority || 'medium', messages])).rows[0];
  res.status(201).json(row);
});
router.post('/tickets/:id/reply', async (req, res) => res.json({ message: 'Reply added in demo mode' }));
router.get('/ai', async (req, res) => res.json({ answer: 'Check server logs, memory allocation, startup jar, and port binding. AI provider can be wired via OPENAI_API_KEY.' }));
export default router;

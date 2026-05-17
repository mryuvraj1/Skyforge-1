import express from 'express';
import { auth } from '../middleware/auth.js';
import { query } from '../db/pool.js';

const router = express.Router();
router.use(auth);
router.get('/wallet', (req, res) => res.json({ balance: req.user.wallet_balance, currency: 'USD' }));
router.post('/wallet/topup', async (req, res) => {
  const amount = Number(req.body.amount || 0);
  const user = (await query('UPDATE users SET wallet_balance=wallet_balance+$1 WHERE id=$2 RETURNING id,wallet_balance', [amount, req.user.id])).rows[0];
  res.json({ message: 'Demo wallet credited', user });
});
router.get('/invoices', async (req, res) => res.json((await query('SELECT * FROM invoices WHERE user_id=$1 ORDER BY created_at DESC', [req.user.id])).rows));
router.post('/checkout', async (req, res) => res.json({ checkoutUrl: '/billing', gateway: req.body.gateway || 'demo', message: 'Payment session created in demo mode' }));
router.post('/refunds', async (req, res) => res.json({ message: 'Refund request submitted' }));
router.post('/webhooks/:gateway', async (req, res) => res.json({ received: true, gateway: req.params.gateway }));
export default router;

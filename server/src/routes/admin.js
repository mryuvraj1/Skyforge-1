import express from 'express';
import { auth, role } from '../middleware/auth.js';
import { query } from '../db/pool.js';

const router = express.Router();
router.use(auth, role('admin', 'super_admin'));
router.get('/overview', async (req, res) => {
  const [users, servers, revenue, pending] = await Promise.all([
    query('SELECT count(*)::int AS count FROM users'),
    query('SELECT count(*)::int AS count FROM servers'),
    query("SELECT coalesce(sum(total),0)::numeric AS total FROM invoices WHERE status='paid'"),
    query("SELECT count(*)::int AS count FROM marketplace_products WHERE status='pending'")
  ]);
  res.json({ users: users.rows[0].count, servers: servers.rows[0].count, revenue: revenue.rows[0].total, pendingProducts: pending.rows[0].count });
});
router.get('/users', async (req, res) => res.json((await query('SELECT id,name,email,role,wallet_balance,suspended,created_at FROM users ORDER BY created_at DESC')).rows));
router.patch('/users/:id', async (req, res) => res.json((await query('UPDATE users SET role=coalesce($1,role), suspended=coalesce($2,suspended) WHERE id=$3 RETURNING id,name,email,role,suspended', [req.body.role, req.body.suspended, req.params.id])).rows[0]));
router.get('/nodes', async (req, res) => res.json((await query('SELECT * FROM nodes ORDER BY created_at DESC')).rows));
router.post('/nodes', async (req, res) => res.status(201).json((await query('INSERT INTO nodes (name,fqdn,location,status,memory_mb,disk_mb,cpu_threads) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *', [req.body.name, req.body.fqdn, req.body.location, 'online', req.body.memoryMb || 32768, req.body.diskMb || 250000, req.body.cpuThreads || 8])).rows[0]));
router.get('/audit-logs', async (req, res) => res.json((await query('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100')).rows));
router.get('/analytics/revenue', async (req, res) => res.json([{ month: 'Jan', revenue: 1200 }, { month: 'Feb', revenue: 2600 }, { month: 'Mar', revenue: 4100 }, { month: 'Apr', revenue: 5200 }]));
router.get('/pterodactyl/sync', async (req, res) => res.json({ message: 'Pterodactyl sync layer ready', urlConfigured: Boolean(process.env.PTERODACTYL_URL) }));
export default router;

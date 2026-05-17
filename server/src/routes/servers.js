import express from 'express';
import { auth } from '../middleware/auth.js';
import { query } from '../db/pool.js';
import { audit } from '../middleware/security.js';

const router = express.Router();
router.use(auth);

router.get('/', async (req, res) => {
  const rows = (await query('SELECT s.*, p.name AS plan_name, e.name AS egg_name, n.name AS node_name FROM servers s LEFT JOIN plans p ON p.id=s.plan_id LEFT JOIN eggs e ON e.id=s.egg_id LEFT JOIN nodes n ON n.id=s.node_id WHERE s.user_id=$1 ORDER BY s.created_at DESC', [req.user.id])).rows;
  res.json(rows);
});

router.post('/', audit('server.create'), async (req, res) => {
  const plan = (await query('SELECT * FROM plans WHERE id=$1 AND active=true', [req.body.planId])).rows[0];
  if (!plan) return res.status(404).json({ message: 'Plan not found' });
  if (plan.billing_type === 'paid' && Number(req.user.wallet_balance) < Number(plan.price)) return res.status(402).json({ message: 'Wallet balance too low' });
  const node = (await query('SELECT * FROM nodes WHERE status=$1 ORDER BY created_at LIMIT 1', ['online'])).rows[0];
  const server = (await query(
    `INSERT INTO servers (user_id,node_id,plan_id,egg_id,name,status,power_state,memory_mb,disk_mb,cpu_limit,expires_at,startup_command)
     VALUES ($1,$2,$3,$4,$5,'installing','offline',$6,$7,$8,now()+($9 || ' days')::interval,(SELECT startup_command FROM eggs WHERE id=$4))
     RETURNING *`,
    [req.user.id, node?.id, plan.id, plan.egg_id, req.body.name || plan.name, plan.memory_mb, plan.disk_mb, plan.cpu_limit, plan.duration_days]
  )).rows[0];
  res.status(201).json(server);
});

router.get('/:id', async (req, res) => {
  const server = (await query('SELECT s.*, p.name AS plan_name, e.name AS egg_name, n.name AS node_name FROM servers s LEFT JOIN plans p ON p.id=s.plan_id LEFT JOIN eggs e ON e.id=s.egg_id LEFT JOIN nodes n ON n.id=s.node_id WHERE s.id=$1 AND s.user_id=$2', [req.params.id, req.user.id])).rows[0];
  if (!server) return res.status(404).json({ message: 'Server not found' });
  res.json(server);
});

router.post('/:id/power', audit('server.power'), async (req, res) => {
  if (!['start', 'stop', 'restart', 'kill'].includes(req.body.action)) return res.status(400).json({ message: 'Invalid action' });
  const state = req.body.action === 'stop' || req.body.action === 'kill' ? 'offline' : 'running';
  const server = (await query('UPDATE servers SET power_state=$1,status=$2 WHERE id=$3 AND user_id=$4 RETURNING *', [state, 'ready', req.params.id, req.user.id])).rows[0];
  if (!server) return res.status(404).json({ message: 'Server not found' });
  req.app.get('io').to(`server:${server.id}`).emit('console', `[GTX] Power action ${req.body.action} queued`);
  res.json(server);
});

router.post('/:id/reinstall', audit('server.reinstall'), async (req, res) => res.json({ message: 'Reinstall queued', serverId: req.params.id }));
router.post('/:id/clone', audit('server.clone'), async (req, res) => res.json({ message: 'Clone queued', serverId: req.params.id }));
router.get('/:id/files', async (req, res) => res.json([{ name: 'server.properties', type: 'file' }, { name: 'plugins', type: 'folder' }, { name: 'logs/latest.log', type: 'file' }]));
router.post('/:id/files/upload', audit('server.files.upload'), async (req, res) => res.json({ message: 'Upload accepted in demo mode' }));
router.get('/:id/backups', async (req, res) => res.json([{ id: 'b1', name: 'Manual Backup', size: '128MB', createdAt: new Date() }]));
router.post('/:id/backups', audit('server.backup.create'), async (req, res) => res.json({ message: 'Backup queued' }));
router.get('/:id/databases', async (req, res) => res.json([{ name: 'minecraft_main', host: 'db.internal', status: 'online' }]));
router.get('/:id/schedules', async (req, res) => res.json([{ name: 'Daily restart', cron: '0 4 * * *', enabled: true }]));
router.patch('/:id/startup', audit('server.startup.update'), async (req, res) => {
  const row = (await query('UPDATE servers SET startup_command=$1, variables=$2 WHERE id=$3 AND user_id=$4 RETURNING *', [req.body.startupCommand, JSON.stringify(req.body.variables || {}), req.params.id, req.user.id])).rows[0];
  res.json(row);
});

export default router;

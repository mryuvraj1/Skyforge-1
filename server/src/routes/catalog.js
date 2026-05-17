import express from 'express';
import { auth } from '../middleware/auth.js';
import { role } from '../middleware/auth.js';
import { query } from '../db/pool.js';

const router = express.Router();
router.get('/plans', async (req, res) => res.json((await query('SELECT p.*, e.name AS egg_name FROM plans p LEFT JOIN eggs e ON e.id=p.egg_id WHERE p.active=true ORDER BY featured DESC, price ASC')).rows));
router.get('/eggs', async (req, res) => res.json((await query('SELECT * FROM eggs ORDER BY type,name')).rows));
router.get('/marketplace', async (req, res) => {
  const search = `%${req.query.search || ''}%`;
  res.json((await query("SELECT * FROM marketplace_products WHERE status='approved' AND (title ILIKE $1 OR category ILIKE $1) ORDER BY featured DESC, downloads DESC", [search])).rows);
});
router.post('/marketplace/:id/install', auth, async (req, res) => {
  await query('UPDATE marketplace_products SET downloads=downloads+1 WHERE id=$1', [req.params.id]);
  res.json({ message: 'One-click install queued', productId: req.params.id });
});
router.post('/marketplace', auth, async (req, res) => {
  const row = (await query('INSERT INTO marketplace_products (creator_id,title,category,subcategory,type,price,description,image_url,status) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *', [req.user.id, req.body.title, req.body.category, req.body.subcategory, req.body.type, req.body.price || 0, req.body.description, req.body.imageUrl, 'pending'])).rows[0];
  res.status(201).json(row);
});
router.patch('/marketplace/:id/approve', auth, role('admin', 'super_admin'), async (req, res) => res.json((await query("UPDATE marketplace_products SET status='approved' WHERE id=$1 RETURNING *", [req.params.id])).rows[0]));
export default router;

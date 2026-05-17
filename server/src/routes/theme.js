import express from 'express';
import { auth, role } from '../middleware/auth.js';
import { query } from '../db/pool.js';

const router = express.Router();
router.get('/active', async (req, res) => res.json((await query('SELECT * FROM themes WHERE active=true LIMIT 1')).rows[0]));
router.get('/', auth, role('admin', 'super_admin'), async (req, res) => res.json((await query('SELECT * FROM themes ORDER BY created_at DESC')).rows));
router.post('/', auth, role('admin', 'super_admin'), async (req, res) => res.status(201).json((await query('INSERT INTO themes (name,tokens,custom_css) VALUES ($1,$2,$3) RETURNING *', [req.body.name, JSON.stringify(req.body.tokens || {}), req.body.customCss])).rows[0]));
router.post('/:id/activate', auth, role('admin', 'super_admin'), async (req, res) => {
  await query('UPDATE themes SET active=false');
  res.json((await query('UPDATE themes SET active=true WHERE id=$1 RETURNING *', [req.params.id])).rows[0]);
});
router.post('/:id/versions', auth, role('admin', 'super_admin'), async (req, res) => {
  const row = (await query('INSERT INTO theme_versions (theme_id,version_name,tokens,custom_css,custom_html,custom_js,created_by) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *', [req.params.id, req.body.versionName || 'Backup', JSON.stringify(req.body.tokens || {}), req.body.customCss, req.body.customHtml, req.body.customJs, req.user.id])).rows[0];
  res.status(201).json(row);
});
router.get('/:id/versions', auth, role('admin', 'super_admin'), async (req, res) => res.json((await query('SELECT * FROM theme_versions WHERE theme_id=$1 ORDER BY created_at DESC', [req.params.id])).rows));
router.post('/snippets', auth, async (req, res) => {
  const row = (await query('INSERT INTO code_snippets (owner_id,title,type,code,visibility) VALUES ($1,$2,$3,$4,$5) RETURNING *', [req.user.id, req.body.title, req.body.type, req.body.code, req.body.visibility || 'private'])).rows[0];
  res.status(201).json(row);
});
router.get('/marketplace/list', async (req, res) => res.json((await query("SELECT * FROM theme_marketplace WHERE status='approved' ORDER BY featured DESC, rating DESC")).rows));
export default router;

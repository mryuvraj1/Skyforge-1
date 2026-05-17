import bcrypt from 'bcryptjs';
import { query, pool } from './pool.js';
import { env } from '../config/env.js';

async function first(sql, params) {
  return (await query(sql, params)).rows[0];
}

const passwordHash = await bcrypt.hash(env.superAdminPassword, 12);
await query(
  `INSERT INTO users (name,email,password_hash,role,email_verified,wallet_balance)
   VALUES ($1,$2,$3,'super_admin',true,250)
   ON CONFLICT (email) DO NOTHING`,
  ['GTXNodes Owner', env.superAdminEmail, passwordHash]
);

const minecraft = await first(
  `INSERT INTO eggs (name,type,docker_image,startup_command,install_script,variables)
   VALUES ('Minecraft Java','minecraft','eclipse-temurin:21','java -Xms128M -Xmx{{MEMORY}}M -jar server.jar nogui','download paper jar','[{"key":"VERSION","value":"1.21.4"}]')
   RETURNING *`
).catch(() => first(`SELECT * FROM eggs WHERE type='minecraft' LIMIT 1`));

const vps = await first(
  `INSERT INTO eggs (name,type,docker_image,startup_command,install_script)
   VALUES ('Ubuntu VPS','vps','ubuntu:22.04','/bin/bash','bootstrap ssh user')
   RETURNING *`
).catch(() => first(`SELECT * FROM eggs WHERE type='vps' LIMIT 1`));

await query(`INSERT INTO nodes (name,fqdn,location,status) VALUES
('Mumbai Game Node 01','node-in-01.gtxnodes.local','Mumbai, India','online'),
('Singapore Edge 01','node-sg-01.gtxnodes.local','Singapore','online')
ON CONFLICT DO NOTHING`);

await query(
  `INSERT INTO plans (name,slug,type,billing_type,price,currency,memory_mb,disk_mb,cpu_limit,duration_days,egg_id,features,featured)
   VALUES
   ('Free Minecraft Starter','free-minecraft-starter','minecraft','free',0,'USD',1024,5120,100,7,$1,'["Ad supported","Queue startup","1 backup"]',true),
   ('Premium Minecraft Pro','premium-minecraft-pro','minecraft','paid',5.99,'USD',4096,30000,250,30,$1,'["Instant startup","DDoS protection","3 backups"]',true),
   ('Budget VPS','budget-vps','vps','paid',7.99,'USD',2048,40000,200,30,$2,'["Root shell","Snapshots","IPv4 allocation"]',true)
   ON CONFLICT (slug) DO NOTHING`,
  [minecraft.id, vps.id]
);

await query(`INSERT INTO marketplace_products (title,category,subcategory,type,price,description,status,featured,rating,reviews_count)
VALUES
('Paper Survival Template','Minecraft','Templates','template',0,'Optimized Paper survival setup with sane defaults.','approved',true,4.8,42),
('Premium Lobby Setup','Minecraft','Maps','resource_pack',4.99,'Animated lobby, menus and spawn protection.','approved',true,4.6,18),
('Node.js Bot Starter','Discord Bot','Templates','docker_image',0,'Discord.js starter with env variable examples.','approved',false,4.4,11)
ON CONFLICT DO NOTHING`);

await query(`INSERT INTO themes (name,active,tokens,custom_css)
VALUES ('GTX Neon Cloud',true,'{"primary":"#00ffa6","accent":"#ff3b3b","background":"#080808","panel":"#151515","radius":12,"glass":0.72}',NULL)
ON CONFLICT DO NOTHING`);

console.log('Demo data seeded');
await pool.end();

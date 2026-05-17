CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  role TEXT NOT NULL DEFAULT 'user',
  avatar TEXT,
  discord_id TEXT,
  email_verified BOOLEAN DEFAULT FALSE,
  two_factor_enabled BOOLEAN DEFAULT FALSE,
  wallet_balance NUMERIC(12,2) DEFAULT 0,
  suspended BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  refresh_token_hash TEXT NOT NULL,
  ip TEXT,
  user_agent TEXT,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS nodes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  fqdn TEXT NOT NULL,
  location TEXT,
  status TEXT DEFAULT 'online',
  memory_mb INT DEFAULT 32768,
  disk_mb INT DEFAULT 250000,
  cpu_threads INT DEFAULT 8,
  pterodactyl_node_id TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS eggs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'minecraft',
  docker_image TEXT,
  startup_command TEXT,
  install_script TEXT,
  variables JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL DEFAULT 'minecraft',
  billing_type TEXT NOT NULL DEFAULT 'paid',
  price NUMERIC(12,2) DEFAULT 0,
  currency TEXT DEFAULT 'USD',
  memory_mb INT DEFAULT 1024,
  disk_mb INT DEFAULT 5120,
  cpu_limit INT DEFAULT 100,
  duration_days INT DEFAULT 30,
  egg_id UUID REFERENCES eggs(id),
  features JSONB DEFAULT '[]',
  featured BOOLEAN DEFAULT FALSE,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS servers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  node_id UUID REFERENCES nodes(id),
  plan_id UUID REFERENCES plans(id),
  egg_id UUID REFERENCES eggs(id),
  name TEXT NOT NULL,
  identifier TEXT UNIQUE DEFAULT substr(md5(random()::text), 1, 8),
  status TEXT DEFAULT 'installing',
  power_state TEXT DEFAULT 'offline',
  ip TEXT DEFAULT 'pending',
  port INT DEFAULT 25565,
  memory_mb INT DEFAULT 1024,
  disk_mb INT DEFAULT 5120,
  cpu_limit INT DEFAULT 100,
  expires_at TIMESTAMPTZ,
  startup_command TEXT,
  variables JSONB DEFAULT '{}',
  pterodactyl_server_id TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS marketplace_products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  subcategory TEXT,
  type TEXT NOT NULL,
  price NUMERIC(12,2) DEFAULT 0,
  currency TEXT DEFAULT 'USD',
  description TEXT,
  image_url TEXT,
  install_payload JSONB DEFAULT '{}',
  rating NUMERIC(2,1) DEFAULT 0,
  reviews_count INT DEFAULT 0,
  status TEXT DEFAULT 'pending',
  featured BOOLEAN DEFAULT FALSE,
  downloads INT DEFAULT 0,
  revenue_split NUMERIC(5,2) DEFAULT 70,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  invoice_no TEXT UNIQUE NOT NULL,
  subtotal NUMERIC(12,2) DEFAULT 0,
  tax NUMERIC(12,2) DEFAULT 0,
  total NUMERIC(12,2) DEFAULT 0,
  currency TEXT DEFAULT 'USD',
  status TEXT DEFAULT 'unpaid',
  gateway TEXT,
  due_at TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  items JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tickets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  subject TEXT NOT NULL,
  category TEXT DEFAULT 'support',
  priority TEXT DEFAULT 'medium',
  status TEXT DEFAULT 'open',
  messages JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS themes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  active BOOLEAN DEFAULT FALSE,
  tokens JSONB NOT NULL DEFAULT '{}',
  custom_css TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS theme_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  theme_id UUID REFERENCES themes(id) ON DELETE CASCADE,
  version_name TEXT NOT NULL,
  tokens JSONB NOT NULL DEFAULT '{}',
  custom_css TEXT,
  custom_html TEXT,
  custom_js TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS code_snippets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  code TEXT NOT NULL,
  visibility TEXT DEFAULT 'private',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS theme_marketplace (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID REFERENCES users(id),
  theme_id UUID REFERENCES themes(id),
  title TEXT NOT NULL,
  price NUMERIC(12,2) DEFAULT 0,
  rating NUMERIC(2,1) DEFAULT 0,
  reviews_count INT DEFAULT 0,
  verified_creator BOOLEAN DEFAULT FALSE,
  featured BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id UUID REFERENCES users(id),
  action TEXT NOT NULL,
  target TEXT,
  ip TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

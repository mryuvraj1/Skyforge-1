import dotenv from 'dotenv';
dotenv.config({ path: '../../.env' });
dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.API_PORT || process.env.PORT || 5000),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  apiUrl: process.env.API_URL || 'http://localhost:5000',
  databaseUrl: process.env.DATABASE_URL || 'postgres://gtxnodes:gtxnodes@localhost:5432/gtxnodes_dashboard',
  jwtSecret: process.env.JWT_SECRET || 'dev_secret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'dev_refresh_secret',
  superAdminEmail: process.env.SUPER_ADMIN_EMAIL || 'owner@gtxnodes.xyz',
  superAdminPassword: process.env.SUPER_ADMIN_PASSWORD || 'ChangeMeNow123!',
  discordClientId: process.env.DISCORD_CLIENT_ID,
  discordClientSecret: process.env.DISCORD_CLIENT_SECRET,
  discordCallbackUrl: process.env.DISCORD_CALLBACK_URL || 'http://localhost:5000/api/auth/discord/callback',
  pterodactylUrl: process.env.PTERODACTYL_URL,
  pterodactylAppApiKey: process.env.PTERODACTYL_APP_API_KEY
};

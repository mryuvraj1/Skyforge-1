import http from 'http';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { Server } from 'socket.io';
import { env } from './config/env.js';
import { apiLimiter } from './middleware/security.js';
import authRoutes from './routes/auth.js';
import serverRoutes from './routes/servers.js';
import catalogRoutes from './routes/catalog.js';
import billingRoutes from './routes/billing.js';
import supportRoutes from './routes/support.js';
import adminRoutes from './routes/admin.js';
import themeRoutes from './routes/theme.js';

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: env.clientUrl } });
app.set('io', io);

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(apiLimiter);

app.get('/api/health', (req, res) => res.json({ ok: true, name: 'GTXNodes Dashboard API' }));
app.use('/api/auth', authRoutes);
app.use('/api/servers', serverRoutes);
app.use('/api/catalog', catalogRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/support', supportRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/theme', themeRoutes);

io.on('connection', (socket) => {
  socket.on('join-server', (serverId) => {
    socket.join(`server:${serverId}`);
    socket.emit('console', '[GTX] Console websocket connected');
  });
  socket.on('command', ({ serverId, command }) => {
    io.to(`server:${serverId}`).emit('console', `> ${command}`);
    io.to(`server:${serverId}`).emit('console', '[GTX] Command accepted in demo mode');
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === 'ZodError') return res.status(400).json({ message: err.errors[0]?.message || 'Validation failed' });
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

server.listen(env.port, () => console.log(`GTXNodes API running on ${env.port}`));

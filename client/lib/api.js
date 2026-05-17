import axios from 'axios';

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
export const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';

export const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const demo = {
  user: { id: 'demo-admin', name: 'GTXNodes Owner', email: 'owner@gtxnodes.xyz', role: 'super_admin', wallet_balance: 250 },
  servers: [
    { id: 'srv-1', name: 'Survival Network', status: 'ready', power_state: 'running', type: 'minecraft', memory_mb: 4096, disk_mb: 30000, cpu_limit: 250, ip: 'play.gtxnodes.xyz', port: 25565, egg_name: 'Minecraft Java', node_name: 'Mumbai Game Node 01' },
    { id: 'srv-2', name: 'Discord Bot', status: 'ready', power_state: 'offline', type: 'discord', memory_mb: 512, disk_mb: 2048, cpu_limit: 100, ip: 'bot.internal', port: 3000, egg_name: 'Node.js Bot', node_name: 'Singapore Edge 01' }
  ],
  plans: [
    { id: 'p1', name: 'Free Minecraft Starter', billing_type: 'free', price: 0, memory_mb: 1024, disk_mb: 5120, cpu_limit: 100, features: ['Ad supported', 'Queue startup', '1 backup'], egg_name: 'Minecraft Java' },
    { id: 'p2', name: 'Premium Minecraft Pro', billing_type: 'paid', price: 5.99, memory_mb: 4096, disk_mb: 30000, cpu_limit: 250, features: ['Instant startup', 'DDoS protection', '3 backups'], egg_name: 'Minecraft Java' },
    { id: 'p3', name: 'Budget VPS', billing_type: 'paid', price: 7.99, memory_mb: 2048, disk_mb: 40000, cpu_limit: 200, features: ['Root shell', 'Snapshots', 'IPv4 allocation'], egg_name: 'Ubuntu VPS' }
  ],
  products: [
    { id: 'm1', title: 'Paper Survival Template', category: 'Minecraft', type: 'template', price: 0, rating: 4.8, reviews_count: 42, featured: true },
    { id: 'm2', title: 'Premium Lobby Setup', category: 'Minecraft', type: 'resource_pack', price: 4.99, rating: 4.6, reviews_count: 18, featured: true },
    { id: 'm3', title: 'Node.js Bot Starter', category: 'Discord Bot', type: 'docker_image', price: 0, rating: 4.4, reviews_count: 11 }
  ]
};

export async function getOrDemo(path, fallback) {
  try {
    const { data } = await api.get(path);
    return data;
  } catch {
    return fallback;
  }
}

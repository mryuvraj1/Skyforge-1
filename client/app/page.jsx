import Link from 'next/link';
import { Cpu, Gamepad2, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import Card from '../components/Card';

export default function Landing() {
  return (
    <main>
      <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[.25em] text-[var(--primary)]">Premium Game Cloud</p>
          <h1 className="mt-5 text-5xl font-black leading-tight lg:text-7xl">A commercial-grade hosting dashboard for games, VPS, bots and websites.</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/58">Modern cloud panel UX, Pterodactyl-style server control, marketplace, billing, support, themes, analytics and admin operations.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link className="btn-primary" href="/dashboard">Open Dashboard</Link><Link className="btn-ghost" href="/login">Login</Link></div>
        </div>
        <Card className="relative overflow-hidden">
          <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-[var(--primary)]/10 blur-3xl" />
          <div className="grid gap-4">
            {[[Gamepad2, 'Minecraft templates'], [Cpu, 'VPS & Docker eggs'], [ShieldCheck, 'Billing and admin'], [Zap, 'Realtime console']].map(([Icon, label]) => <div key={label} className="flex items-center gap-4 rounded-xl bg-white/5 p-4"><Icon className="text-[var(--primary)]" /><span className="font-bold">{label}</span></div>)}
          </div>
        </Card>
      </section>
    </main>
  );
}

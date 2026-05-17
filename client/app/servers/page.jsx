import Link from 'next/link';
import Shell from '../../components/Shell';
import Card from '../../components/Card';
import { demo } from '../../lib/api';

export default function Servers() {
  return <Shell title="Servers" subtitle="Pterodactyl-style server control"><div className="grid gap-5 md:grid-cols-2">{demo.servers.map(s=><Card key={s.id}><div className="flex items-center justify-between"><h2 className="text-2xl font-black">{s.name}</h2><span className="rounded-full bg-[var(--primary)]/10 px-3 py-1 text-[var(--primary)]">{s.power_state}</span></div><p className="mt-2 text-white/50">{s.egg_name} on {s.node_name}</p><p className="mt-2 text-white/50">{s.ip}:{s.port}</p><div className="mt-5 grid gap-2 text-sm text-white/60"><p>RAM {s.memory_mb}MB</p><p>Disk {s.disk_mb}MB</p><p>CPU {s.cpu_limit}%</p></div><Link className="btn-primary mt-6 inline-block" href={`/servers/${s.id}`}>Manage</Link></Card>)}</div></Shell>;
}

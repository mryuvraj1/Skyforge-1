import Shell from '../../components/Shell';
import Card from '../../components/Card';
import { demo } from '../../lib/api';

export default function Marketplace() {
  return <Shell title="Marketplace" subtitle="Templates, plugins, mods, Docker images and themes"><div className="mb-5 flex gap-3"><input className="input max-w-md" placeholder="Search marketplace" /><button className="btn-primary">Search</button></div><div className="grid gap-5 md:grid-cols-3">{demo.products.map(p=><Card key={p.id}><span className="rounded-full bg-white/10 px-3 py-1 text-xs">{p.category}</span><h2 className="mt-4 text-2xl font-black">{p.title}</h2><p className="mt-2 text-white/50">{p.type}</p><p className="mt-4 text-3xl font-black text-[var(--primary)]">{p.price ? `$${p.price}` : 'Free'}</p><p className="mt-2 text-white/50">★ {p.rating} ({p.reviews_count})</p><button className="btn-primary mt-5 w-full">One-click install</button></Card>)}</div></Shell>;
}

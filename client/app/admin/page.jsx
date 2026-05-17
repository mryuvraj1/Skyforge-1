import { Package, Server, Store, Users } from 'lucide-react';
import Shell from '../../components/Shell';
import Stat from '../../components/Stat';
import Card from '../../components/Card';

export default function Admin() {
  return <Shell title="Admin Control"><div className="grid gap-5"><div className="grid gap-4 md:grid-cols-4"><Stat icon={Users} label="Users" value="1,284" /><Stat icon={Server} label="Servers" value="342" /><Stat icon={Store} label="Pending Products" value="12" /><Stat icon={Package} label="Nodes" value="8" /></div><Card><h2 className="text-2xl font-black">Operations</h2><div className="mt-5 grid gap-3 md:grid-cols-3">{['User management','Node management','Marketplace approvals','Coupons/promos','Audit logs','Pterodactyl sync'].map(x=><button key={x} className="btn-ghost text-left">{x}</button>)}</div></Card></div></Shell>;
}

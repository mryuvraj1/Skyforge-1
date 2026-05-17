import { CreditCard, LifeBuoy, Server, Wallet } from 'lucide-react';
import Shell from '../../components/Shell';
import Stat from '../../components/Stat';
import Card from '../../components/Card';

export default function Dashboard() {
  return <Shell title="Overview"><div className="grid gap-5"><div className="grid gap-4 md:grid-cols-4"><Stat icon={Server} label="Active Servers" value="2" /><Stat icon={Wallet} label="Wallet" value="$250" /><Stat icon={CreditCard} label="Invoices" value="3" /><Stat icon={LifeBuoy} label="Open Tickets" value="1" /></div><div className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]"><Card><h2 className="text-xl font-black">Resource Usage</h2><div className="mt-5 grid gap-3">{['CPU 42%','RAM 68%','Disk 31%'].map(x=><div key={x} className="rounded-xl bg-white/5 p-4">{x}<div className="mt-2 h-2 rounded-full bg-white/10"><div className="h-full w-2/3 rounded-full bg-[var(--primary)]" /></div></div>)}</div></Card><Card><h2 className="text-xl font-black">Notifications</h2><div className="mt-4 grid gap-3 text-white/60"><p>Premium Minecraft Pro renewed.</p><p>Marketplace product approved.</p><p>Node Mumbai 01 uptime 99.99%.</p></div></Card></div></div></Shell>;
}

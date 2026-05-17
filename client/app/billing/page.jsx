import Shell from '../../components/Shell';
import Card from '../../components/Card';

export default function Billing() {
  return <Shell title="Billing"><div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]"><Card><h2 className="text-2xl font-black">Wallet</h2><p className="mt-4 text-5xl font-black text-[var(--primary)]">$250.00</p><button className="btn-primary mt-6 w-full">Add Funds</button></Card><Card><h2 className="text-2xl font-black">Invoices</h2><div className="mt-5 grid gap-3">{['INV-1001 Paid $5.99','INV-1002 Unpaid $7.99','INV-1003 Paid $4.99'].map(x=><div key={x} className="rounded-xl bg-white/5 p-4">{x}</div>)}</div></Card></div></Shell>;
}

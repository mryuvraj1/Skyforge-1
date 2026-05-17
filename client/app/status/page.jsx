import Card from '../../components/Card';

export default function Status() {
  return <main className="mx-auto max-w-4xl px-4 py-16"><h1 className="text-5xl font-black">Status Page</h1><div className="mt-8 grid gap-4">{['Mumbai Game Node 01','Singapore Edge 01','Billing API','Marketplace'].map(x=><Card key={x}><div className="flex justify-between"><b>{x}</b><span className="text-[var(--primary)]">Operational</span></div></Card>)}</div></main>;
}

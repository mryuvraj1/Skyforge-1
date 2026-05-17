import Shell from '../../components/Shell';
import Card from '../../components/Card';

export default function Analytics() {
  return <Shell title="Analytics"><div className="grid gap-5 md:grid-cols-2">{['Revenue charts','User growth','Server performance','Node uptime','Error logs','Realtime widgets'].map(x=><Card key={x}><h2 className="text-2xl font-black">{x}</h2><div className="mt-5 h-44 rounded-xl bg-gradient-to-r from-[var(--primary)]/20 to-[var(--accent)]/20" /></Card>)}</div></Shell>;
}

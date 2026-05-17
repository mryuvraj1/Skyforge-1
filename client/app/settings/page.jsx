import Shell from '../../components/Shell';
import Card from '../../components/Card';

export default function Settings() {
  return <Shell title="Settings"><div className="grid gap-5 md:grid-cols-2">{['Profile','Security & 2FA','API Keys','Email Templates','SMS Notifications','Language'].map(x=><Card key={x}><h2 className="text-2xl font-black">{x}</h2><p className="mt-2 text-white/50">Configure {x.toLowerCase()}.</p><button className="btn-ghost mt-5">Manage</button></Card>)}</div></Shell>;
}

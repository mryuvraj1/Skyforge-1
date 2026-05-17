import Shell from '../../components/Shell';
import Card from '../../components/Card';

export default function Support() {
  return <Shell title="Support Center"><div className="grid gap-5 lg:grid-cols-[1fr_.8fr]"><Card><h2 className="text-2xl font-black">Open Ticket</h2><div className="mt-5 grid gap-3"><input className="input" placeholder="Subject" /><select className="input"><option>Technical</option><option>Billing</option><option>Abuse</option></select><textarea className="input min-h-40" placeholder="Message" /><button className="btn-primary w-fit">Submit</button></div></Card><Card><h2 className="text-2xl font-black">AI Assistant</h2><p className="mt-3 text-white/55">Ask for troubleshooting, startup flags, plugin conflicts or optimization suggestions.</p><button className="btn-ghost mt-5">Ask AI</button></Card></div></Shell>;
}

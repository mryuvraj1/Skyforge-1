import Card from './Card';

export default function Stat({ icon: Icon, label, value }) {
  return <Card><div className="flex items-center justify-between"><div><p className="text-sm text-white/45">{label}</p><p className="mt-2 text-3xl font-black">{value}</p></div>{Icon && <Icon className="text-[var(--primary)]" size={30} />}</div></Card>;
}

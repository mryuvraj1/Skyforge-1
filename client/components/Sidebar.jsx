'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Brush, CreditCard, Gauge, LifeBuoy, LineChart, Package, Server, Settings, Shield, Store, Users } from 'lucide-react';

const userItems = [
  ['/dashboard', 'Overview', Gauge],
  ['/servers', 'Servers', Server],
  ['/marketplace', 'Marketplace', Store],
  ['/billing', 'Billing', CreditCard],
  ['/support', 'Support', LifeBuoy],
  ['/theme', 'Theme', Brush],
  ['/settings', 'Settings', Settings]
];
const adminItems = [
  ['/admin', 'Admin', Shield],
  ['/analytics', 'Analytics', LineChart]
];

export default function Sidebar() {
  const path = usePathname();
  const items = [...userItems, ...adminItems];
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-white/10 bg-black/40 p-4 backdrop-blur-xl lg:block">
      <Link href="/" className="mb-8 flex items-center gap-3 px-2 text-2xl font-black"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--primary)] text-black">G</span>GTXNodes</Link>
      <nav className="grid gap-2">
        {items.map(([href, label, Icon]) => <Link key={href} href={href} className={`side-link ${path === href ? 'side-active' : ''}`}><Icon size={18} />{label}</Link>)}
      </nav>
    </aside>
  );
}

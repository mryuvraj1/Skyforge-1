import Sidebar from './Sidebar';

export default function Shell({ children, title = 'Dashboard', subtitle = 'Premium hosting command center' }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="min-w-0 flex-1 p-4 lg:p-8">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-sm font-bold uppercase tracking-[.2em] text-[var(--primary)]">GTXNodes Dashboard</p><h1 className="mt-2 text-3xl font-black lg:text-5xl">{title}</h1><p className="mt-2 text-white/50">{subtitle}</p></div>
          <div className="rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-4 py-2 text-sm text-[var(--primary)]">Live Demo Mode</div>
        </div>
        {children}
      </main>
    </div>
  );
}

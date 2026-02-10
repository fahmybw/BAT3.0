import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';
import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

const links = ['dashboard', 'brain', 'chat', 'content', 'calendar', 'libraries', 'settings'];

export async function AppShell({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect('/sign-in');

  return (
    <div className="grid min-h-screen grid-cols-[220px_1fr]">
      <aside className="border-r border-white/10 p-4">
        <div className="mb-6 text-xl font-bold">BAT</div>
        <nav className="space-y-2">
          {links.map((x) => <Link key={x} href={`/app/${x}`} className="block rounded-lg px-3 py-2 capitalize hover:bg-white/10">{x}</Link>)}
        </nav>
      </aside>
      <main className="p-6">
        <header className="mb-6 flex items-center justify-between"><p>{session.user.email}</p><ThemeToggle /></header>
        {children}
      </main>
    </div>
  );
}

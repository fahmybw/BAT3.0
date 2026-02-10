import Link from 'next/link';

const sections = [
  ['Problem', 'Agencies juggle chat, content, calendars, and posting across scattered tools.'],
  ['Solution', 'BAT unifies strategy, generation, approvals, and posting in one AI workflow.'],
  ['Features', 'Brain memory, AI chat, content generation, calendar wizard, and libraries with history.'],
  ['How it works', '1) Feed BAT Brain 2) Generate content 3) Approve calendar 4) Auto-post via connectors.'],
  ['Testimonials', '“BAT replaced 5 tools.” — Placeholder'],
  ['Pricing', 'Starter / Pro / Agency placeholders'],
  ['FAQs', 'Deployment, connectors, and AI model options included.'],
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-14 text-center">
        <h1 className="text-5xl font-bold">BAT: AI Social Media Agency Platform</h1>
        <p className="mt-4 text-lg text-slate-400">Replace your traditional agency workflow end-to-end.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/sign-up" className="rounded-xl bg-indigo-500 px-5 py-3 text-white">Sign up</Link>
          <Link href="/sign-in" className="rounded-xl border border-white/20 px-5 py-3">Sign in</Link>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map(([title, body]) => <div key={title} className="rounded-2xl border border-white/10 bg-card p-5"><h2 className="font-semibold">{title}</h2><p className="mt-2 text-sm text-slate-400">{body}</p></div>)}
      </div>
    </div>
  );
}

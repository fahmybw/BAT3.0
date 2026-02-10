'use client';

import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), []);
  return <button onClick={() => { const next=!dark; setDark(next); document.documentElement.classList.toggle('dark', next); localStorage.setItem('theme', next ? 'dark':'light'); }} className="rounded-xl border border-white/20 px-3 py-1 text-sm">{dark ? 'Dark' : 'Light'}</button>;
}

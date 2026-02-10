import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BAT - AI Social Media Agency',
  description: 'BAT replaces your agency workflow end-to-end.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="gradient-bg min-h-screen">
        <script dangerouslySetInnerHTML={{ __html: `(()=>{const t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}})();` }} />
        {children}
      </body>
    </html>
  );
}

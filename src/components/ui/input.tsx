import { cn } from '@/lib/utils';

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn('w-full rounded-xl border border-white/10 bg-card px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500', props.className)} />;
}

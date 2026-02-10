'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  channel: z.string().min(1),
  purpose: z.string().min(1),
  postType: z.string().min(1),
  tone: z.string().min(1),
  length: z.string().min(1),
  audience: z.string().min(1),
  cta: z.string().min(1),
  extraInput: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function ContentForm() {
  const { register, handleSubmit } = useForm<FormValues>({ resolver: zodResolver(schema) });
  return (
    <form action="/api/content" method="post" onSubmit={handleSubmit(() => {})} className="grid gap-2 rounded-2xl border border-white/10 p-4 md:grid-cols-4">
      {['channel','purpose','postType','tone','length','audience','cta'].map((k) => <input key={k} {...register(k as keyof FormValues)} name={k} placeholder={k} className="rounded-xl border p-2 bg-card" required />)}
      <input {...register('extraInput')} name="extraInput" placeholder="extra input" className="rounded-xl border p-2 bg-card md:col-span-3" />
      <button className="rounded-xl bg-indigo-500 text-white">Generate + Save</button>
    </form>
  );
}

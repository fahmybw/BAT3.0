import OpenAI from 'openai';

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function generateText(prompt: string, fallback: string) {
  if (!client) return `${fallback}\n\n[MOCK MODE ENABLED: add OPENAI_API_KEY for real generation]`;
  const res = await client.chat.completions.create({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }] });
  return res.choices[0]?.message?.content || fallback;
}

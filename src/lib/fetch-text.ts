export async function fetchUrlText(url: string) {
  try {
    const html = await fetch(url).then((r) => r.text());
    return html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 8000);
  } catch {
    return 'Failed to fetch URL in MVP environment.';
  }
}

import { defineMiddleware } from 'astro:middleware';

// Every external link opens in a new tab, on all pages (also links written in markdown).
// Exception: Atleta registration links, because the Atleta widget opens those in a pop-up.
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = (await response.text()).replace(/<a\b[^>]*\bhref="https?:\/\/[^"]*"[^>]*>/g, (tag) => {
    if (/href="https?:\/\/(www\.)?atleta\.cc\/e\//.test(tag)) return tag;
    let out = tag;
    if (!/\starget=/.test(out)) out = out.replace(/>$/, ' target="_blank">');
    if (!/\srel=/.test(out)) out = out.replace(/>$/, ' rel="noopener">');
    return out;
  });
  return new Response(html, { status: response.status, headers: response.headers });
});
